require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
const admin = require('firebase-admin');
const programs = require('./data/programs.json');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let db = null;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    db = admin.firestore();
    console.log('Firebase Admin connected');
  } catch (err) {
    console.error('Firebase initialization error:', err.message);
  }
}

const GRADE_POINTS = {
  A1: 1, B2: 2, B3: 3, C4: 4, C5: 5, C6: 6, D7: 7, E8: 8, F9: 9
};

function evaluateWassce(cores, electives) {
  const englishPt = GRADE_POINTS[cores.english] || 9;
  const mathsPt = GRADE_POINTS[cores.maths] || 9;
  const thirdCorePt = Math.min(
    GRADE_POINTS[cores.science] || 9,
    GRADE_POINTS[cores.social] || 9
  );

  const sortedElectives = [...electives]
    .map(e => ({ ...e, point: GRADE_POINTS[e.grade] || 9 }))
    .sort((a, b) => a.point - b.point);

  const best3Electives = sortedElectives.slice(0, 3);
  const electivesTotal = best3Electives.reduce((sum, e) => sum + e.point, 0);
  const aggregate = englishPt + mathsPt + thirdCorePt + electivesTotal;

  const hasD7OrWorseInCore = englishPt >= 7 || mathsPt >= 7 || thirdCorePt >= 7;
  const hasD7OrWorseInBestElectives = best3Electives.some(e => e.point >= 7);
  const hasAnyD7OrWorse = hasD7OrWorseInCore || hasD7OrWorseInBestElectives;

  const matchedPrograms = programs.filter(prog => {
    if (!prog.acceptsD7 && hasAnyD7OrWorse) return false;
    if (aggregate > prog.cutoff) return false;

    if (prog.requiredElectives && prog.requiredElectives.length > 0) {
      const studentElectiveNames = electives
        .filter(e => (GRADE_POINTS[e.grade] || 9) <= 6)
        .map(e => e.subject.toLowerCase());
      const meetsReq = prog.requiredElectives.every(req =>
        studentElectiveNames.includes(req.toLowerCase())
      );
      if (!meetsReq) return false;
    }
    return true;
  }).map(prog => ({
    ...prog,
    chance: aggregate <= prog.cutoff - 2 ? 'High Admission Probability' : 'Competitive / Borderline'
  }));

  return { aggregate, hasAnyD7OrWorse, matchedPrograms };
}

app.get('/api/config', (req, res) => {
  res.json({
    paystackPublicKey: process.env.PAYSTACK_PUBLIC_KEY || '',
    unlockPriceGhs: Number(process.env.UNLOCK_PRICE_GHS) || 20
  });
});

app.post('/api/preview', (req, res) => {
  const { cores, electives } = req.body;
  if (!cores || !electives || electives.length < 3) {
    return res.status(400).json({ error: 'Please select all core and at least 3 elective grades.' });
  }

  const { aggregate, hasAnyD7OrWorse, matchedPrograms } = evaluateWassce(cores, electives);

  res.json({
    aggregate,
    hasAnyD7OrWorse,
    totalMatches: matchedPrograms.length
  });
});

app.post('/api/unlock', async (req, res) => {
  const { reference, studentName, cores, electives } = req.body;
  if (!reference) return res.status(400).json({ error: 'Payment reference required.' });

  try {
    const verifyRes = await axios.get(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
    );

    if (verifyRes.data?.data?.status !== 'success') {
      return res.status(402).json({ error: 'Payment not verified.' });
    }

    const result = evaluateWassce(cores, electives);

    if (db) {
      await db.collection('placement_reports').doc(reference).set({
        reference,
        studentName: studentName || 'Candidate',
        cores,
        electives,
        aggregate: result.aggregate,
        matchCount: result.matchedPrograms.length,
        createdAt: new Date().toISOString()
      });
    }

    res.json({ unlocked: true, ...result });
  } catch (err) {
    console.error('Paystack verify error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Could not verify transaction. Contact support.' });
  }
});

app.post('/api/ai-counselor', async (req, res) => {
  const { question, aggregate, matchedPrograms } = req.body;
  if (!question) return res.status(400).json({ error: 'Question is required.' });

  try {
    const programSummary = (matchedPrograms || [])
      .slice(0, 12)
      .map(p => `${p.program} at ${p.university} (Cut-off: ${p.cutoff})`)
      .join('; ');

    const aiRes = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert Ghanaian tertiary education and career counselor at DukesWASSCE Advisory. Give concise, encouraging, practical advice on university admissions, nursing/teacher training colleges, cut-off points, and career prospects in Ghana.'
          },
          {
            role: 'user',
            content: `Student Aggregate: ${aggregate}. Qualifying Programs: ${programSummary || 'None yet'}. Student Question: ${question}`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const reply = aiRes.data?.choices?.[0]?.message?.content || 'Unable to generate advice right now.';
    res.json({ reply });
  } catch (err) {
    console.error('OpenRouter error:', err.response?.data || err.message);
    res.status(500).json({ error: 'AI counselor is temporarily unavailable.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`WASSCE Placement Hub running on port ${PORT}`));
