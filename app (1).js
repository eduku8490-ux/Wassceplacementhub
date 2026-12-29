// ============================================================================
// DUKESWASSCE ADVISORY - COMPLETE SHS/NVTI CURRICULUM & PLACEMENT ENGINE
// ============================================================================

const GRADE_POINTS = {
  A1: 1, B2: 2, B3: 3, C4: 4, C5: 5, C6: 6, D7: 7, E8: 8, F9: 9
};

const SHS_DEPARTMENTS = {
  "General Science": [
    "Elective Mathematics", "Physics", "Chemistry", "Biology",
    "Geography", "Information & Communication Technology (ICT)",
    "Technical Drawing", "Applied Electricity", "Electronics",
    "General Agriculture", "Animal Husbandry", "Crop Husbandry & Horticulture",
    "Food and Nutrition", "French", "Music", "Physical Education"
  ],
  "General Arts": [
    "Literature in English", "History", "Government", "Economics",
    "Geography", "Christian Religious Studies (CRS)", "Islamic Religious Studies (IRS)",
    "French", "Elective Mathematics", "Ghanaian Language (Twi/Ga/Ewe/Dagbani)",
    "General Knowledge in Art (GKA)", "Music", "Information & Communication Technology (ICT)",
    "Traditional Religion", "Social & Cultural Studies", "Arabic"
  ],
  "Business": [
    "Financial Accounting", "Business Management", "Principles of Cost Accounting",
    "Economics", "Elective Mathematics", "Information & Communication Technology (ICT)",
    "French", "Typewriting", "Clerical Office Duties", "Commerce",
    "Geography", "Government", "History", "Literature in English",
    "Christian Religious Studies (CRS)", "Statistics & Business Law"
  ],
  "Home Economics": [
    "Management in Living", "Food and Nutrition", "Clothing and Textiles",
    "General Knowledge in Art (GKA)", "Biology", "Chemistry",
    "Economics", "French", "Information & Communication Technology (ICT)",
    "Picture Making", "Textiles", "Leatherwork", "Basketry",
    "Ceramics", "Graphic Design", "Catering & Hospitality"
  ],
  "Visual Arts": [
    "General Knowledge in Art (GKA)", "Graphic Design", "Picture Making",
    "Textiles", "Sculpture", "Ceramics", "Leatherwork", "Basketry",
    "Jewellery", "Economics", "French", "Literature in English",
    "Information & Communication Technology (ICT)", "History",
    "Technical Drawing", "Photography & Digital Media"
  ],
  "Agricultural Science": [
    "General Agriculture", "Animal Husbandry", "Crop Husbandry & Horticulture",
    "Fisheries", "Forestry", "Chemistry", "Physics",
    "Elective Mathematics", "Biology", "Geography", "Economics",
    "Information & Communication Technology (ICT)", "Farm Mechanization",
    "Soil Science", "Agribusiness Management", "French"
  ],
  "Technical / Engineering": [
    "Technical Drawing", "Applied Electricity", "Electronics",
    "Auto Mechanics", "Building Construction", "Woodwork",
    "Metalwork", "Welding & Fabrication", "Elective Mathematics",
    "Physics", "Chemistry", "Information & Communication Technology (ICT)",
    "Plumbing & Gas Fitting", "Refrigeration & Air-Conditioning",
    "Engineering Science", "Economics"
  ],
  "NVTI / Vocational & TVET": [
    "Catering & Hospitality Operations", "Fashion Design & Dressmaking",
    "Electrical Installation Work", "Motor Vehicle Mechanics",
    "Building & Construction Craft", "Welding & Fabrication Technology",
    "Carpentry & Joinery", "Plumbing & Pipe Fitting",
    "Information Technology & Office Software", "Secretarial & Office Management",
    "Cosmetology & Beauty Therapy", "Graphic Design & Printing",
    "Accounting & Bookkeeping", "Refrigeration & Air Conditioning",
    "Electronics Servicing", "General Textiles & Weaving"
  ]
};

const TERTIARY_PROGRAMS = [
  {
    id: "ug-med",
    university: "University of Ghana (UG)",
    location: "Legon, Accra (Greater Accra Region)",
    category: "Public University",
    faculty: "School of Medicine and Dentistry",
    program: "Bachelor of Medicine & Bachelor of Surgery (MBChB)",
    cutoff: 7,
    allowedDepts: ["General Science"],
    requiredElectives: ["Biology", "Chemistry"],
    acceptsD7: false,
    entranceExam: "Yes — Mandatory Written Entrance Exam & Selection Interview",
    notes: "Requires A1–B3 in Core & Science Electives. Highly competitive."
  },
  {
    id: "knust-pharm",
    university: "Kwame Nkrumah University of Science & Technology (KNUST)",
    location: "Kumasi (Ashanti Region)",
    category: "Public University",
    faculty: "Faculty of Pharmacy and Pharmaceutical Sciences",
    program: "Doctor of Pharmacy (PharmD)",
    cutoff: 8,
    allowedDepts: ["General Science"],
    requiredElectives: ["Chemistry", "Biology"],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Strict Aggregate & Core Science Screening",
    notes: "Physics or Elective Mathematics required as third science elective."
  },
  {
    id: "knust-civil",
    university: "Kwame Nkrumah University of Science & Technology (KNUST)",
    location: "Kumasi (Ashanti Region)",
    category: "Public University",
    faculty: "College of Engineering",
    program: "BSc. Civil Engineering",
    cutoff: 9,
    allowedDepts: ["General Science", "Technical / Engineering"],
    requiredElectives: ["Elective Mathematics", "Physics"],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Aggregate Selection",
    notes: "Strong performance in Elective Maths and Physics is mandatory."
  },
  {
    id: "ug-law",
    university: "University of Ghana (UG)",
    location: "Legon, Accra (Greater Accra Region)",
    category: "Public University",
    faculty: "University of Ghana School of Law",
    program: "Bachelor of Laws (LLB)",
    cutoff: 8,
    allowedDepts: ["General Arts", "Business", "General Science"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "Yes — Mandatory Law Entrance Examination & Panel Interview",
    notes: "Open to all strong SHS tracks with A1–C6 in all 6 subjects."
  },
  {
    id: "ug-admin",
    university: "University of Ghana (UG)",
    location: "Legon, Accra (Greater Accra Region)",
    category: "Public University",
    faculty: "University of Ghana Business School (UGBS)",
    program: "BSc. Administration (Accounting / Banking & Finance)",
    cutoff: 10,
    allowedDepts: ["Business", "General Arts", "General Science"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Business & General Arts applicants with Economics/Maths have priority."
  },
  {
    id: "ucc-com",
    university: "University of Cape Coast (UCC)",
    location: "Cape Coast (Central Region)",
    category: "Public University",
    faculty: "School of Business",
    program: "Bachelor of Commerce (Accounting / Finance / HRM)",
    cutoff: 14,
    allowedDepts: ["Business", "General Arts", "General Science"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Strong placement record for Business and Economics students."
  },
  {
    id: "uds-nursing",
    university: "University for Development Studies (UDS)",
    location: "Tamale (Northern Region)",
    category: "Public University",
    faculty: "School of Nursing and Midwifery",
    program: "BSc. Nursing / BSc. Midwifery",
    cutoff: 14,
    allowedDepts: ["General Science", "Home Economics"],
    requiredElectives: ["Biology"],
    acceptsD7: false,
    entranceExam: "Yes — Departmental Selection Interview Required",
    notes: "Open to General Science and Home Economics (Biology option)."
  },
  {
    id: "uds-agric",
    university: "University for Development Studies (UDS)",
    location: "Nyankpala Campus, Tamale (Northern Region)",
    category: "Public University",
    faculty: "Faculty of Agriculture, Food and Consumer Sciences",
    program: "BSc. Agricultural Technology / Agribusiness",
    cutoff: 24,
    allowedDepts: ["Agricultural Science", "General Science", "Home Economics", "Business"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Ideal for Agricultural Science and General Science graduates."
  },
  {
    id: "ubids-it",
    university: "SDD University of Business & Integrated Development Studies (SDD-UBIDS)",
    location: "Bamahu, Wa (Upper West Region)",
    category: "Public University",
    faculty: "Faculty of Information and Communication Technology",
    program: "BSc. Information Technology / Computer Science",
    cutoff: 22,
    allowedDepts: ["General Science", "Business", "General Arts", "Technical / Engineering"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Credit pass (C6 or better) in Core Mathematics is strictly checked."
  },
  {
    id: "ubids-ids",
    university: "SDD University of Business & Integrated Development Studies (SDD-UBIDS)",
    location: "Bamahu, Wa (Upper West Region)",
    category: "Public University",
    faculty: "Faculty of Integrated Development Studies",
    program: "BA. Integrated Development Studies / Social & Development Admin",
    cutoff: 24,
    allowedDepts: ["General Arts", "Business", "Home Economics", "Visual Arts", "Agricultural Science"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Popular multi-disciplinary degree for Arts and Business candidates."
  },
  {
    id: "uew-bed",
    university: "University of Education, Winneba (UEW)",
    location: "Winneba / Ajumako (Central Region)",
    category: "Public University",
    faculty: "Faculty of Educational Studies",
    program: "B.Ed. Social Studies / English / Guidance & Counselling",
    cutoff: 22,
    allowedDepts: ["General Arts", "Business", "Home Economics", "Visual Arts"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Direct pathway to Ghana Education Service (GES) teaching placement."
  },
  {
    id: "aamusted-tvet",
    university: "Akenten Appiah-Menka University (AAMUSTED)",
    location: "Kumasi & Mampong (Ashanti Region)",
    category: "Public University",
    faculty: "Faculty of Technical & Vocational Education",
    program: "BSc. Construction / Automotive / Catering & Hospitality Education",
    cutoff: 24,
    allowedDepts: ["Technical / Engineering", "Home Economics", "Visual Arts", "Agricultural Science", "NVTI / Vocational & TVET"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Cut-Off Admission",
    notes: "Accepts Technical, Home Economics, Visual Arts & NVTI Certificate II holders."
  },
  {
    id: "moh-rgn",
    university: "Ministry of Health Nursing & Midwifery Training Colleges (NMTC)",
    location: "Tamale, Bolgatanga, Wa, Kumasi, Korle-Bu & Nationwide",
    category: "Nursing & Health",
    faculty: "Nursing & Midwifery Council (NMC) Accredited Colleges",
    program: "Diploma in Registered General Nursing (RGN) / Midwifery",
    cutoff: 24,
    allowedDepts: ["General Science", "General Arts", "Home Economics", "Agricultural Science"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "Yes — Mandatory MOH Online Aptitude Screening & Physical Interview",
    notes: "Requires A1–C6 in English, Core Maths, Integrated Science + 3 Electives."
  },
  {
    id: "moh-nac",
    university: "Ministry of Health Community Health Nursing Training Schools",
    location: "Navrongo, Jirapa, Yendi, Winneba, Oda & Nationwide",
    category: "Nursing & Health",
    faculty: "Allied Health & Community Nursing Division",
    program: "Certificate in Nurse Assistant Clinical (NAC) / Preventive (NAP)",
    cutoff: 30,
    allowedDepts: ["General Science", "General Arts", "Home Economics", "Business", "Visual Arts", "Agricultural Science"],
    requiredElectives: [],
    acceptsD7: true,
    entranceExam: "Yes — Mandatory MOH Selection Interview",
    notes: "Accepts aggregate up to 30 (including up to two D7 grades depending on quota)."
  },
  {
    id: "coe-bed",
    university: "Public Colleges of Education (Bagabaga, Gbewaa, Tumu, Wesley, Tamale CoE)",
    location: "All 16 Regions of Ghana",
    category: "Teacher Training",
    faculty: "Affiliated to UG, KNUST, UCC, UDS & UEW",
    program: "4-Year Bachelor of Education (B.Ed. Early Grade / Primary / JHS)",
    cutoff: 28,
    allowedDepts: ["General Science", "General Arts", "Business", "Home Economics", "Visual Arts", "Agricultural Science", "Technical / Engineering"],
    requiredElectives: [],
    acceptsD7: false,
    entranceExam: "No Entrance Exam — Direct Admission + Student Teacher Allowance",
    notes: "Requires A1–C6 in English, Core Maths & 3 Electives. Includes monthly allowance."
  },
  {
    id: "tatu-hnd",
    university: "Tamale Technical University (TaTU) / Kumasi Technical University (KsTU)",
    location: "Tamale (Northern) / Kumasi (Ashanti)",
    category: "Technical & Private",
    faculty: "Faculty of Business & Applied Sciences",
    program: "HND Accountancy / Marketing / Hotel, Catering & Institutional Management",
    cutoff: 34,
    allowedDepts: ["Business", "General Arts", "Home Economics", "Visual Arts", "General Science", "NVTI / Vocational & TVET"],
    requiredElectives: [],
    acceptsD7: true,
    entranceExam: "No Entrance Exam — Direct HND Admission",
    notes: "Accepts D7 in selected subjects; graduates can top up to BTech in 1.5 years."
  },
  {
    id: "htu-eng",
    university: "Ho Technical University (HTU) / Takoradi Technical University (TTU)",
    location: "Ho (Volta) / Takoradi (Western)",
    category: "Technical & Private",
    faculty: "Faculty of Engineering & Built Environment",
    program: "HND Electrical/Electronic Engineering / Civil / Fashion Design",
    cutoff: 34,
    allowedDepts: ["Technical / Engineering", "General Science", "Visual Arts", "Home Economics", "NVTI / Vocational & TVET"],
    requiredElectives: [],
    acceptsD7: true,
    entranceExam: "No Entrance Exam — Direct Practical & HND Admission",
    notes: "Ideal pathway for Technical and NVTI Certificate II candidates."
  },
  {
    id: "private-access",
    university: "Central University / Valley View University / Wisconsin International University",
    location: "Accra, Kumasi & Techiman Campuses",
    category: "Technical & Private",
    faculty: "School of Business, IT & Nursing",
    program: "BSc. Business Administration / IT / Diploma Access Route",
    cutoff: 36,
    allowedDepts: ["General Science", "General Arts", "Business", "Home Economics", "Visual Arts", "Agricultural Science", "Technical / Engineering", "NVTI / Vocational & TVET"],
    requiredElectives: [],
    acceptsD7: true,
    entranceExam: "No Entrance Exam — Direct Admission (1-Semester Access if D7 in Core)",
    notes: "Flexible admission for candidates with D7/E8 seeking private degree progression."
  }
];

const GRADES_LIST = ["A1", "B2", "B3", "C4", "C5", "C6", "D7", "E8", "F9"];

let isUnlocked = false;
let currentAssessment = null;
let activeFilter = "ALL";

function initPortal() {
  const deptSelect = document.getElementById("shsDepartment");
  if (!deptSelect) return;

  deptSelect.innerHTML = "";
  Object.keys(SHS_DEPARTMENTS).forEach(dept => {
    const opt = document.createElement("option");
    opt.value = dept;
    opt.textContent = dept;
    deptSelect.appendChild(opt);
  });

  document.querySelectorAll(".grade-dropdown").forEach(selectEl => {
    selectEl.innerHTML = "";
    GRADES_LIST.forEach(grade => {
      const opt = document.createElement("option");
      opt.value = grade;
      opt.textContent = grade;
      selectEl.appendChild(opt);
    });
  });

  renderElectiveSelectors(deptSelect.value);

  deptSelect.addEventListener("change", (e) => {
    renderElectiveSelectors(e.target.value);
  });

  document.getElementById("evaluateBtn").addEventListener("click", runPlacementAssessment);
  document.getElementById("payUnlockBtn").addEventListener("click", handlePaymentUnlock);
  document.getElementById("askAdvisorBtn").addEventListener("click", handleAdvisorQuery);

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      if (currentAssessment) {
        displayPrograms(currentAssessment.matchedPrograms);
      }
    });
  });
}

function renderElectiveSelectors(department) {
  const subjects = SHS_DEPARTMENTS[department] || [];
  const container = document.getElementById("electiveRowsContainer");
  const label = document.getElementById("electiveCountLabel");
  label.textContent = `${subjects.length} official electives loaded for ${department}`;

  container.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const row = document.createElement("div");
    row.className = "elective-row";

    const subjSelect = document.createElement("select");
    subjSelect.className = "elective-subject-select";
    subjects.forEach((subj, idx) => {
      const opt = document.createElement("option");
      opt.value = subj;
      opt.textContent = subj;
      if (idx === i) opt.selected = true;
      subjSelect.appendChild(opt);
    });

    const gradeSelect = document.createElement("select");
    gradeSelect.className = "elective-grade-select";
    GRADES_LIST.forEach(g => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = g;
      gradeSelect.appendChild(opt);
    });

    row.appendChild(subjSelect);
    row.appendChild(gradeSelect);
    container.appendChild(row);
  }
}

function runPlacementAssessment() {
  const candidateName = document.getElementById("candidateName").value.trim() || "Prospective Candidate";
  const department = document.getElementById("shsDepartment").value;

  const english = document.getElementById("coreEnglish").value;
  const maths = document.getElementById("coreMaths").value;
  const science = document.getElementById("coreScience").value;
  const social = document.getElementById("coreSocial").value;

  const subjectEls = document.querySelectorAll(".elective-subject-select");
  const gradeEls = document.querySelectorAll(".elective-grade-select");

  const electives = [];
  const chosenSet = new Set();
  for (let i = 0; i < subjectEls.length; i++) {
    const subj = subjectEls[i].value;
    const grd = gradeEls[i].value;
    if (chosenSet.has(subj)) {
      alert(`Duplicate elective selected: "${subj}". Please select 4 distinct elective subjects.`);
      return;
    }
    chosenSet.add(subj);
    electives.push({ subject: subj, grade: grd, point: GRADE_POINTS[grd] });
  }

  const engPt = GRADE_POINTS[english];
  const mathPt = GRADE_POINTS[maths];
  const sciPt = GRADE_POINTS[science];
  const socPt = GRADE_POINTS[social];
  const bestThirdCorePt = Math.min(sciPt, socPt);

  const sortedElectives = [...electives].sort((a, b) => a.point - b.point);
  const best3Electives = sortedElectives.slice(0, 3);
  const electiveSum = best3Electives.reduce((acc, item) => acc + item.point, 0);

  const aggregate = engPt + mathPt + bestThirdCorePt + electiveSum;

  const coreWeak = engPt >= 7 || mathPt >= 7 || bestThirdCorePt >= 7;
  const electiveWeak = best3Electives.some(e => e.point >= 7);
  const hasD7OrWorse = coreWeak || electiveWeak;

  const matchedPrograms = TERTIARY_PROGRAMS.filter(prog => {
    if (!prog.allowedDepts.includes(department)) return false;
    if (!prog.acceptsD7 && hasD7OrWorse) return false;
    if (aggregate > prog.cutoff) return false;

    if (prog.requiredElectives && prog.requiredElectives.length > 0) {
      const passedElectives = electives
        .filter(e => e.point <= 6)
        .map(e => e.subject.toLowerCase());
      const hasAllRequired = prog.requiredElectives.every(req =>
        passedElectives.includes(req.toLowerCase())
      );
      if (!hasAllRequired) return false;
    }
    return true;
  }).map(prog => {
    let probability = "Competitive Match";
    let badgeClass = "badge-comp";
    if (!prog.acceptsD7 && aggregate <= prog.cutoff - 3) {
      probability = "High Admission Probability";
      badgeClass = "badge-high";
    } else if (prog.acceptsD7 && hasD7OrWorse) {
      probability = "D7 / TVET Alternative Route";
      badgeClass = "badge-alt";
    } else if (aggregate <= prog.cutoff - 2) {
      probability = "High Admission Probability";
      badgeClass = "badge-high";
    }
    return { ...prog, probability, badgeClass };
  });

  currentAssessment = {
    candidateName,
    department,
    aggregate,
    hasD7OrWorse,
    matchedPrograms
  };

  updateAssessmentUI();
}

function updateAssessmentUI() {
  const { candidateName, department, aggregate, hasD7OrWorse, matchedPrograms } = currentAssessment;

  const resultsSection = document.getElementById("resultsSection");
  resultsSection.classList.remove("hidden");

  document.getElementById("candidateSubtitle").textContent = `${candidateName} • ${department} Track`;
  document.getElementById("metricAggregate").textContent = String(aggregate).padStart(2, "0");
  document.getElementById("metricTotal").textContent = `${matchedPrograms.length} Courses`;

  const highCount = matchedPrograms.filter(p => p.probability.includes("High")).length;
  document.getElementById("metricHighChance").textContent = `${highCount} High`;

  const statusEl = document.getElementById("metricGradeStatus");
  if (hasD7OrWorse) {
    statusEl.textContent = "D7/E8 Present";
    statusEl.style.color = "var(--amber-700)";
  } else {
    statusEl.textContent = "All A1–C6 Cleared";
    statusEl.style.color = "var(--emerald-700)";
  }

  document.getElementById("d7AdvisoryBanner").classList.toggle("hidden", !hasD7OrWorse);

  const nursingMatch = matchedPrograms.find(p => p.category === "Nursing & Health");
  const teacherMatch = matchedPrograms.find(p => p.category === "Teacher Training");
  const verdictBox = document.getElementById("trainingVerdictBox");

  if (nursingMatch && teacherMatch) {
    verdictBox.innerHTML = `<strong>Nursing &amp; Teacher Training Eligibility:</strong> With Aggregate <strong>${aggregate}</strong>, you qualify for both <strong>${nursingMatch.program}</strong> (Interview required) and <strong>4-Year B.Ed. Colleges of Education</strong> (Direct admission + allowance).`;
  } else if (nursingMatch) {
    verdictBox.innerHTML = `<strong>Health Training Eligibility:</strong> With Aggregate <strong>${aggregate}</strong>, you qualify for <strong>${nursingMatch.program}</strong> via Ministry of Health selection interview.`;
  } else if (teacherMatch) {
    verdictBox.innerHTML = `<strong>Teacher Training Eligibility:</strong> With Aggregate <strong>${aggregate}</strong>, you qualify for <strong>Public Colleges of Education (B.Ed.)</strong>.`;
  } else {
    verdictBox.innerHTML = `<strong>Nursing &amp; Teacher Training Note:</strong> Public Diploma Nursing (Cut-off 24) and Colleges of Education (Cut-off 28) require A1–C6 in Core &amp; Electives. See your qualifying Technical &amp; Access programs below.`;
  }

  document.getElementById("gateCountText").textContent = matchedPrograms.length;
  displayPrograms(matchedPrograms);

  resultsSection.scrollIntoView({ behavior: "smooth" });
}

function displayPrograms(programs) {
  const container = document.getElementById("programsContainer");
  container.innerHTML = "";

  const filtered = activeFilter === "ALL"
    ? programs
    : programs.filter(p => p.category === activeFilter);

  if (filtered.length === 0) {
    container.innerHTML = `<div class="program-item"><p style="color: var(--text-muted); font-size: 14px;">No programs found under this specific filter for your current grade profile. Switch to <strong>All Qualifying Programs</strong> to view all available pathways.</p></div>`;
    return;
  }

  const visiblePrograms = isUnlocked ? filtered : filtered.slice(0, 2);

  visiblePrograms.forEach(prog => {
    const card = document.createElement("div");
    card.className = "program-item";
    card.innerHTML = `
      <div class="prog-top">
        <div>
          <div class="prog-uni">${prog.university}</div>
          <div class="prog-title">${prog.program}</div>
        </div>
        <span class="badge ${prog.badgeClass}">${prog.probability}</span>
      </div>
      <div class="prog-meta">
        <div><strong>Faculty / School:</strong> ${prog.faculty}</div>
        <div><strong>Campus Location:</strong> ${prog.location}</div>
        <div><strong>Cut-Off Aggregate:</strong> ${prog.cutoff} (Yours: ${currentAssessment.aggregate})</div>
        <div><strong>Entrance Exam / Screening:</strong> ${prog.entranceExam}</div>
      </div>
      <p style="font-size: 12.5px; color: var(--text-muted); margin-top: 8px;">
        <strong>Advisory Note:</strong> ${prog.notes}
      </p>
    `;
    container.appendChild(card);
  });
}

function handlePaymentUnlock() {
  const btn = document.getElementById("payUnlockBtn");
  btn.textContent = "Verifying Payment Confirmation...";
  btn.disabled = true;

  setTimeout(() => {
    isUnlocked = true;
    const receiptRef = "DW-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("paywallGate").classList.add("hidden");
    document.getElementById("filterTabs").classList.remove("hidden");
    document.getElementById("printPdfBtn").classList.remove("hidden");
    document.getElementById("counselorSection").classList.remove("hidden");

    document.getElementById("printCandidateName").textContent = currentAssessment.candidateName;
    document.getElementById("printDepartment").textContent = currentAssessment.department;
    document.getElementById("printReceiptRef").textContent = receiptRef;

    displayPrograms(currentAssessment.matchedPrograms);
  }, 900);
}

function handleAdvisorQuery() {
  const input = document.getElementById("advisorQuestion");
  const replyBox = document.getElementById("advisorReply");
  const q = input.value.trim();
  if (!q || !currentAssessment) return;

  const { aggregate, department, matchedPrograms, hasD7OrWorse } = currentAssessment;
  replyBox.classList.remove("hidden");

  let advice = "";
  const lowerQ = q.toLowerCase();

  if (lowerQ.includes("nursing") || lowerQ.includes("health")) {
    advice = hasD7OrWorse
      ? `With a D7/E8 in your core or elective subjects, direct Diploma in Registered General Nursing (RGN) is restricted because NMC strictly requires A1–C6. However, you can apply for <strong>Nurse Assistant Clinical (NAC)</strong> or enroll in a private university access program to rewrite the single weak subject while studying.`
      : `With Aggregate <strong>${aggregate}</strong> in ${department}, you are eligible to purchase the Ministry of Health (MOH) voucher. Note that Nursing Training requires passing both the online screening and a physical panel interview, whereas a university BSc. Nursing program (such as UDS) depends strictly on your aggregate cut-off.`;
  } else if (lowerQ.includes("teacher") || lowerQ.includes("education") || lowerQ.includes("college")) {
    advice = `Public Colleges of Education offer a 4-Year B.Ed. affiliated to major public universities (UG, KNUST, UCC, UDS, UEW) with no entrance examination for candidates holding A1–C6 in English, Core Maths, and 3 Electives, plus monthly student teacher allowances.`;
  } else {
    const topProg = matchedPrograms[0];
    advice = topProg
      ? `Based on your Aggregate <strong>${aggregate}</strong> (${department}), your strongest placement option is <strong>${topProg.program}</strong> at <strong>${topProg.university}</strong> (${topProg.location}). Make sure you apply early before the admissions portal closes, and keep a backup choice in a Technical University or College of Education.`
      : `Your current aggregate requires targeted Technical University (HND) or Private University Access pathways. Focus on programs marked <strong>D7 / TVET Alternative Route</strong> in your unlocked report above.`;
  }

  replyBox.innerHTML = `<strong>Admissions Desk Guidance:</strong> ${advice}`;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortal);
} else {
  initPortal();
}
