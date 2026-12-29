const GRADES = ['A1', 'B2', 'B3', 'C4', 'C5', 'C6', 'D7', 'E8', 'F9'];

const DEPARTMENTS = {
  'General Science': [
    'Elective Mathematics', 'Physics', 'Chemistry', 'Biology',
    'Geography', 'Information & Communications Technology (ICT)',
    'Technical Drawing', 'Applied Electricity', 'Electronics',
    'General Agriculture', 'Animal Husbandry', 'Crop Husbandry & Horticulture',
    'Food and Nutrition', 'Management in Living', 'French', 'Economics'
  ],
  'General Arts': [
    'Government', 'History', 'Geography', 'Economics',
    'Literature in English', 'Christian Religious Studies (CRS)',
    'Islamic Religious Studies (IRS)', 'Elective Mathematics',
    'French', 'Ghanaian Language (Twi/Ga/Ewe/Dagbani/Dagaare)',
    'General Knowledge in Art (GKA)', 'Music', 'Information & Communications Technology (ICT)',
    'Business Management', 'Social & Environmental Studies', 'Arabic'
  ],
  'Business': [
    'Financial Accounting', 'Business Management', 'Principles of Cost Accounting',
    'Economics', 'Elective Mathematics', 'Typewriting', 'Clerical Office Duties',
    'Information & Communications Technology (ICT)', 'French', 'Geography',
    'Literature in English', 'Government', 'Social Studies Elective',
    'Marketing', 'Entrepreneurship', 'Commerce'
  ],
  'Home Economics': [
    'Management in Living', 'Food and Nutrition', 'Clothing and Textiles',
    'General Knowledge in Art (GKA)', 'Biology', 'Chemistry', 'Economics',
    'French', 'Information & Communications Technology (ICT)', 'Catering',
    'Textiles', 'Leatherwork', 'Ceramics', 'Picture Making',
    'Business Management', 'Entrepreneurship'
  ],
  'Visual Arts': [
    'General Knowledge in Art (GKA)', 'Graphic Design', 'Picture Making',
    'Sculpture', 'Ceramics', 'Textiles', 'Leatherwork', 'Basketry',
    'Jewellery', 'Economics', 'Literature in English', 'French',
    'Information & Communications Technology (ICT)', 'Photography',
    'Printing & Publishing', 'Business Management'
  ],
  'Agricultural Science': [
    'General Agriculture', 'Animal Husbandry', 'Crop Husbandry & Horticulture',
    'Fisheries', 'Forestry', 'Chemistry', 'Physics', 'Biology',
    'Elective Mathematics', 'Geography', 'Economics', 'Business Management',
    'Farm Mechanization', 'Soil Science', 'Agribusiness',
    'Information & Communications Technology (ICT)'
  ],
  'Technical / Engineering': [
    'Technical Drawing', 'Building Construction', 'Woodwork', 'Metalwork',
    'Applied Electricity', 'Electronics', 'Auto Mechanics',
    'Welding & Fabrication', 'Plumbing Craft', 'Elective Mathematics',
    'Physics', 'Chemistry', 'Engineering Science',
    'Information & Communications Technology (ICT)', 'Refrigeration & Air Conditioning',
    'Surveying'
  ],
  'NVTI / Vocational & TVET': [
    'Catering & Hospitality', 'Fashion Design & Dressmaking', 'Cosmetology & Hairdressing',
    'Electrical Installation', 'Blocklaying & Concreting', 'Carpentry & Joinery',
    'Motor Vehicle Mechanics', 'Welding & Fabrication', 'Plumbing & Gas Fitting',
    'Secretarial & Office Practice', 'Information Technology (NVTI)',
    'Graphic & Multimedia Design', 'Leather & Footwear Craft',
    'Refrigeration & Air-Conditioning', 'Painting & Decorating', 'Entrepreneurship & Small Business'
  ]
};

let serverConfig = { paystackPublicKey: '', unlockPriceGhs: 20 };
let latestEvaluation = null;
let unlockedProgramsList = [];

document.addEventListener('DOMContentLoaded', async () => {
  const now = new Date();
  const yr = now.getFullYear();
  const nextYr = yr + 1;
  document.getElementById('admissionCycleBadge').textContent = `${yr} / ${nextYr} Admissions Cycle`;

  document.querySelectorAll('.grade-select').forEach(sel => {
    GRADES.forEach(g => sel.insertAdjacentHTML('beforeend', `<option value="${g}">${g}</option>`));
  });

  const deptSel = document.getElementById('departmentSelect');
  Object.keys(DEPARTMENTS).forEach(dept => {
    deptSel.insertAdjacentHTML('beforeend', `<option value="${dept}">${dept}</option>`);
  });

  deptSel.addEventListener('change', () => renderElectiveRows(deptSel.value));
  renderElectiveRows(deptSel.value);

  try {
    const res = await fetch('/api/config');
    if (res.ok) {
      serverConfig = await res.json();
      document.getElementById('paystackUnlockBtn').textContent =
        `Pay GH₵ ${Number(serverConfig.unlockPriceGhs).toFixed(2)} via Mobile Money / Card to Unlock All`;
    }
  } catch (err) {
    console.error('Config load failed:', err);
  }
});

function renderElectiveRows(dept) {
  const electives = DEPARTMENTS[dept] || [];
  document.getElementById('electiveHeaderLabel').textContent =
    `Department Elective Subjects (${electives.length} official electives loaded for ${dept})`;

  const container = document.getElementById('electivesContainer');
  container.innerHTML = '';

  for (let i = 0; i < 4; i++) {
    const optionsHtml = electives
      .map((subj, idx) => `<option value="${subj}" ${idx === i ? 'selected' : ''}>${subj}</option>`)
      .join('');
    const gradesHtml = GRADES.map(g => `<option value="${g}">${g}</option>`).join('');

    container.insertAdjacentHTML('beforeend', `
      <div class="elective-row">
        <select class="elective-subject">${optionsHtml}</select>
        <select class="elective-grade">${gradesHtml}</select>
      </div>
    `);
  }
}

function getFormPayload() {
  const cores = {
    english: document.getElementById('coreEnglish').value,
    maths: document.getElementById('coreMaths').value,
    science: document.getElementById('coreScience').value,
    social: document.getElementById('coreSocial').value
  };

  const subjEls = document.querySelectorAll('.elective-subject');
  const gradeEls = document.querySelectorAll('.elective-grade');
  const electives = Array.from(subjEls).map((el, idx) => ({
    subject: el.value,
    grade: gradeEls[idx].value
  }));

  return {
    studentName: document.getElementById('studentName').value.trim() || 'Candidate',
    studentEmail: document.getElementById('studentEmail').value.trim(),
    department: document.getElementById('departmentSelect').value,
    cores,
    electives
  };
}

document.getElementById('calculateBtn').addEventListener('click', async () => {
  const payload = getFormPayload();
  latestEvaluation = payload;

  const res = await fetch('/api/preview', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) return alert(data.error || 'Please check your selected grades.');

  document.getElementById('resultsSection').classList.remove('hidden');
  document.getElementById('candidateSummary').textContent = `${payload.studentName} • ${payload.department} Track`;
  document.getElementById('statAggregate').textContent = data.aggregate;
  document.getElementById('statCount').textContent = `${data.totalMatches} Courses`;
  document.getElementById('payGateSub').textContent =
    `You qualify for ${data.totalMatches} accredited programs across Ghana. Complete payment to unlock every university, faculty, campus location, cut-off aggregate, and entrance exam requirement.`;

  document.getElementById('payGateCard').classList.remove('hidden');
  document.getElementById('unlockedContainer').classList.add('hidden');
  document.getElementById('printBtn').classList.add('hidden');
  document.getElementById('aiSection').classList.add('hidden');

  const d7Alert = document.getElementById('d7Alert');
  if (data.hasAnyD7OrWorse) {
    d7Alert.classList.remove('hidden');
    d7Alert.textContent =
      'Compliance Alert: You recorded a D7, E8, or F9 in your core or best elective subjects. Public degree universities strictly require A1–C6, so your report prioritizes Technical Universities, HND, and Diploma pathways that accept D7.';
  } else {
    d7Alert.classList.add('hidden');
  }

  const trainingAlert = document.getElementById('trainingAlert');
  if (!data.hasAnyD7OrWorse && data.aggregate <= 24) {
    trainingAlert.textContent =
      `Nursing & Teacher Training Eligibility: With Aggregate ${data.aggregate}, you qualify for both Diploma in Registered General Nursing (RGN) / Midwifery (Entrance interview required) and 4-Year B.Ed. Colleges of Education.`;
  } else if (!data.hasAnyD7OrWorse && data.aggregate <= 30) {
    trainingAlert.textContent =
      `Teacher Training Eligibility: With Aggregate ${data.aggregate}, you qualify for Colleges of Education (4-Year B.Ed. programs) across Ghana.`;
  } else {
    trainingAlert.textContent =
      `Alternative Tertiary Pathway: With Aggregate ${data.aggregate}, focus on Technical Universities (HND / Diploma), NVTI Higher Certificates, or Mature/Access courses.`;
  }

  document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('paystackUnlockBtn').addEventListener('click', () => {
  if (!serverConfig.paystackPublicKey) {
    return alert('Payment gateway is initializing. Please ensure PAYSTACK_PUBLIC_KEY is set in Render environment variables.');
  }

  const email = latestEvaluation?.studentEmail || 'candidate@dukeswassce.com';
  if (!email.includes('@')) {
    return alert('Please enter a valid email address above to receive your payment receipt.');
  }

  const handler = PaystackPop.setup({
    key: serverConfig.paystackPublicKey,
    email: email,
    amount: Math.round(Number(serverConfig.unlockPriceGhs) * 100),
    currency: 'GHS',
    callback: async (response) => {
      const btn = document.getElementById('paystackUnlockBtn');
      btn.textContent = 'Verifying Payment with Paystack...';
      btn.disabled = true;

      try {
        const verifyRes = await fetch('/api/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            reference: response.reference,
            ...latestEvaluation
          })
        });

        const unlockedData = await verifyRes.json();
        if (unlockedData.unlocked) {
          unlockedProgramsList = unlockedData.matchedPrograms || [];
          document.getElementById('payGateCard').classList.add('hidden');
          document.getElementById('unlockedContainer').classList.remove('hidden');
          document.getElementById('printBtn').classList.remove('hidden');
          document.getElementById('aiSection').classList.remove('hidden');
          renderUnlockedList('ALL');
        } else {
          alert(unlockedData.error || 'Payment verification failed. Please contact support.');
        }
      } catch (err) {
        alert('Network error verifying payment. Please refresh or contact support.');
      } finally {
        btn.disabled = false;
        btn.textContent = `Pay GH₵ ${Number(serverConfig.unlockPriceGhs).toFixed(2)} via Mobile Money / Card to Unlock All`;
      }
    },
    onClose: () => {
      console.log('Paystack checkout closed');
    }
  });

  handler.openIframe();
});

function renderUnlockedList(filterType) {
  const listEl = document.getElementById('programsList');
  listEl.innerHTML = '';

  const filtered = filterType === 'ALL'
    ? unlockedProgramsList
    : unlockedProgramsList.filter(p => p.type === filterType);

  if (filtered.length === 0) {
    listEl.innerHTML = '<p style="font-size:13px; color:#64748b;">No programs matched this specific category filter.</p>';
    return;
  }

  filtered.forEach(item => {
    listEl.insertAdjacentHTML('beforeend', `
      <div class="prog-card">
        <div class="prog-uni">${item.university}</div>
        <div class="prog-title">${item.program}</div>
        <span class="badge-high">${item.chance || 'High Admission Probability'}</span>
        <div class="meta-box">
          <p><strong>Faculty / School:</strong> ${item.faculty || 'Main Academic Faculty'}</p>
          <p><strong>Campus Location:</strong> ${item.campus}</p>
          <p><strong>Cut-Off Aggregate:</strong> ${item.cutoff} (Yours: ${document.getElementById('statAggregate').textContent})</p>
          <p><strong>Entrance Exam / Screening:</strong> ${item.entranceExam || 'Direct Cut-Off Admission'}</p>
        </div>
        <p style="font-size:12px; color:#475569;"><strong>Advisory Note:</strong> ${item.note || 'Ensure all core passes (A1–C6) are met.'}</p>
      </div>
    `);
  });
}

document.getElementById('filterBar').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  renderUnlockedList(e.target.dataset.filter);
});

document.getElementById('askAiBtn').addEventListener('click', async () => {
  const question = document.getElementById('aiInput').value.trim();
  if (!question) return;

  const box = document.getElementById('aiResponseBox');
  box.classList.remove('hidden');
  box.textContent = 'Consulting Admissions Desk AI...';

  try {
    const res = await fetch('/api/ai-counselor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        aggregate: document.getElementById('statAggregate').textContent,
        matchedPrograms: unlockedProgramsList
      })
    });
    const data = await res.json();
    box.textContent = data.reply || data.error || 'Unable to reach AI advisor.';
  } catch (err) {
    box.textContent = 'Connection error reaching AI advisor.';
  }
});
