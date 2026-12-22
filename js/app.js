'use strict';

const campusLocations = [
  { id: 'main-gate', name: 'Front Entrance (Main Gate)', position: { lat: 6.518978, lng: 3.372324 }, category: 'Gate', description: 'Front entrance to Yaba College of Technology.' },
  { id: 'library', name: 'Entrance to Library', position: { lat: 6.517913, lng: 3.375582 }, category: 'Study', description: 'Entrance to Library.' },
  { id: 'medical', name: 'Entrance to Old YCT Medical Centre', position: { lat: 6.519497, lng: 3.375079 }, category: 'Health', description: 'Entrance to Old YCT Medical Centre.' },
  { id: 'bursary', name: 'Bursary / Register Unit / Student Account Section / Bursar\'s Office', position: { lat: 6.517039, lng: 3.374137 }, category: 'Administration', description: 'Bursary / Register Unit / Student Account Section / Bursar\'s Office.' },
  { id: 'student-affairs', name: 'Student Affairs Unit', position: { lat: 6.519248, lng: 3.374952 }, category: 'Support', description: 'Student Affairs Unit.' },
  { id: 'multipurpose-hall', name: 'Multipurpose Hall', position: { lat: 6.518361, lng: 3.376203 }, category: 'Events', description: 'Multipurpose Hall.' },
  { id: 'nacos-office', name: 'NACOS Office', position: { lat: 6.516913, lng: 3.374910 }, category: 'Support', description: 'NACOS Office.' },
  { id: 'front-engineering', name: 'Front of Engineering Building', position: { lat: 6.517018, lng: 3.374772 }, category: 'Academic', description: 'Area in front of the Engineering building.' },
  { id: 'mechanical-workshop-2', name: 'Front of Mechanical Workshop 2', position: { lat: 6.517065, lng: 3.374846 }, category: 'Academic', description: 'Area in front of Mechanical Workshop 2.' },
  { id: 'metallurgical-engineering', name: 'Department of Metallurgical Engineering', position: { lat: 6.517253, lng: 3.374637 }, category: 'Academic', description: 'Department of Metallurgical Engineering.' },
  { id: 'mechanical-workshop-1', name: 'Front of Mechanical Workshop 1', position: { lat: 6.517573, lng: 3.374137 }, category: 'Academic', description: 'Area in front of Mechanical Workshop 1.' },
  { id: 'cnc-workshop', name: 'Front of CNC Engineering Workshop', position: { lat: 6.517610, lng: 3.374169 }, category: 'Academic', description: 'Area in front of the CNC Engineering Workshop.' },
  { id: 'entrepreneurship-centre', name: 'Centre for Entrepreneurship Development / Entrepreneurship Development Building', position: { lat: 6.517581, lng: 3.374109 }, category: 'Academic', description: 'Centre for Entrepreneurship Development building.' },
  { id: 'liberal-studies', name: 'School of Liberal Studies', position: { lat: 6.517850, lng: 3.374076 }, category: 'Academic', description: 'School of Liberal Studies.' },
  { id: 'zenith-bank', name: 'Front of Zenith Bank', position: { lat: 6.517273, lng: 3.374090 }, category: 'Banking', description: 'Area in front of Zenith Bank.' },
  { id: 'yct-microfinance-bank', name: 'Front of YCT Microfinance Bank', position: { lat: 6.517341, lng: 3.373996 }, category: 'Banking', description: 'Area in front of YCT Microfinance Bank.' },
  { id: 'horology-instrumentation', name: 'Entrance to Horology and Instrumentation Section', position: { lat: 6.517483, lng: 3.373926 }, category: 'Academic', description: 'Entrance to the Horology and Instrumentation section.' },
  { id: 'science-complex-entrance-1', name: 'Entrance 1 to Dr Philip Adegbile Science Complex', position: { lat: 6.517596, lng: 3.374057 }, category: 'Academic', description: 'Entrance 1 to the Dr Philip Adegbile Science Complex.' },
  { id: 'art-museum', name: 'Yaba Art Museum / School of Art, Design and Printing Technology', position: { lat: 6.517633, lng: 3.373079 }, category: 'Academic', description: 'Yaba Art Museum and School of Art, Design and Printing Technology.' },
  { id: 'science-technology-complex', name: 'Entrance to Science and Technology Complex', position: { lat: 6.518023, lng: 3.372494 }, category: 'Academic', description: 'Entrance to the Science and Technology Complex.' },
  { id: 'cyber-cafe', name: 'General Cyber Cafe and Snacks Stand', position: { lat: 6.518119, lng: 3.372498 }, category: 'Support', description: 'General cyber cafe and snacks stand.' },
  { id: 'etf-new-building', name: 'Entrance to ETF/NEW Building', position: { lat: 6.517987, lng: 3.374024 }, category: 'Administration', description: 'Entrance to the ETF/NEW building.' },
  { id: 'lotus-bank', name: 'Lotus Bank', position: { lat: 6.518873, lng: 3.372755 }, category: 'Banking', description: 'Lotus Bank.' },
  { id: 'financial-studies', name: 'School of Financial Studies', position: { lat: 6.518067, lng: 3.373788 }, category: 'Academic', description: 'School of Financial Studies.' },
  { id: 'parking-engineering', name: 'Parking Lot, behind Engineering Building', position: { lat: 6.516978, lng: 3.374714 }, category: 'Support', description: 'Parking Lot, behind Engineering Building.' },
  { id: 'new-science-entrance', name: 'Entrance to New Science Building', position: { lat: 6.516673, lng: 3.375200 }, category: 'Academic', description: 'Entrance to New Science Building.' },
  { id: 'polymer-textile', name: 'Polymer and Textile Technology Building', position: { lat: 6.517576, lng: 3.376212 }, category: 'Academic', description: 'Polymer and Textile Technology Building.' },
  { id: 'polymer-textile-entrance', name: 'Entrance to Polymer and Textile', position: { lat: 6.517813, lng: 3.375717 }, category: 'Academic', description: 'Entrance to Polymer and Textile.' },
  { id: 'food-microbiology-lab', name: 'Food Microbiology Lab, Food Technology Department', position: { lat: 6.517821, lng: 3.375729 }, category: 'Academic', description: 'Food Microbiology Lab, Food Technology Department.' },
  { id: 'nutrition-dietetics', name: 'Front of Department of Nutrition and Dietetics, Food Technology', position: { lat: 6.517812, lng: 3.375725 }, category: 'Academic', description: 'Front of Department of Nutrition and Dietetics, Food Technology.' },
  { id: 'back-gate', name: 'Back Gate', position: { lat: 6.517972, lng: 3.376309 }, category: 'Gate', description: 'Back Gate.' },
  { id: 'environmental-studies', name: 'School of Environmental Studies (Surveying and Geoinformatics, Architecture, Quantity Surveying, Estate Management and Valuation)', position: { lat: 6.517911, lng: 3.375897 }, category: 'Academic', description: 'School of Environmental Studies (Surveying and Geoinformatics, Architecture, Quantity Surveying, Estate Management and Valuation).' },
  { id: 'food-technology-building', name: 'Food Technology Building', position: { lat: 6.517826, lng: 3.375722 }, category: 'Academic', description: 'Food Technology Building.' },
  { id: 'volleyball-court', name: 'Volleyball Court', position: { lat: 6.518152, lng: 3.373530 }, category: 'Sports', description: 'Volleyball Court.' },
  { id: 'basketball-court', name: 'Basketball Court', position: { lat: 6.517853, lng: 3.373342 }, category: 'Sports', description: 'Basketball Court.' },
  { id: 'sports-right-sitting', name: 'Sports Complex, Right Sitting Position', position: { lat: 6.518061, lng: 3.374614 }, category: 'Sports', description: 'Sports Complex, Right Sitting Position.' },
  { id: 'science-complex-entrance', name: 'Entrance to Dr Philip Adegbile Science Complex', position: { lat: 6.517929, lng: 3.374152 }, category: 'Academic', description: 'Entrance to Dr Philip Adegbile Science Complex.' },
  { id: 'science-complex-entrance-3', name: 'Entrance 3 to Dr Philip Adegbile Science Complex', position: { lat: 6.519337, lng: 3.374704 }, category: 'Academic', description: 'Entrance 3 to Dr Philip Adegbile Science Complex.' },
  { id: 'hollywood-hostel', name: 'Entrance to Hollywood Hostel', position: { lat: 6.517840, lng: 3.372577 }, category: 'Hostel', description: 'Entrance to Hollywood Hostel.' },
  { id: 'fellowship-centres', name: 'Fellowship Centres', position: { lat: 6.519348, lng: 3.374773 }, category: 'Support', description: 'Fellowship Centres.' },
  { id: 'new-medical', name: 'Entrance to New Medical Centre (FGN Needs Assessment Intervention Fund 2022)', position: { lat: 6.519571, lng: 3.376253 }, category: 'Health', description: 'Entrance to New Medical Centre (FGN Needs Assessment Intervention Fund 2022).' },
  { id: 'management-business', name: 'School of Management and Business Studies Building', position: { lat: 6.518991, lng: 3.376071 }, category: 'Academic', description: 'School of Management and Business Studies Building.' },
  { id: 'micro-credit-hall', name: 'YCT Banking and Finance Micro Credit Banking Hall', position: { lat: 6.519579, lng: 3.375267 }, category: 'Banking', description: 'YCT Banking and Finance Micro Credit Banking Hall.' },
  { id: 'toilet-multipurpose', name: 'Toilet beside Multipurpose Hall', position: { lat: 6.518432, lng: 3.375522 }, category: 'Support', description: 'Toilet beside Multipurpose Hall.' },
  { id: 'skill-acquisition', name: 'Entrance to Skill Acquisition Centre', position: { lat: 6.518341, lng: 3.372011 }, category: 'Academic', description: 'Entrance to Skill Acquisition Centre.' },
  { id: 'sports-complex', name: 'Sports Complex', position: { lat: 6.517964, lng: 3.374164 }, category: 'Sports', description: 'Sports Complex (centre point of the two surveyed corners).' }
];
window.campusLocations = campusLocations;

const studentTypes = [
  { icon: '🎓', title: 'Aspiring student', description: 'Start by checking current admission requirements, application deadlines and course information through official channels.' },
  { icon: '✅', title: 'Newly admitted', description: 'Confirm acceptance, clearance, fee and registration steps for your admission year before making payments.', profile: 'new' },
  { icon: '🔄', title: 'Returning student', description: 'Check current fee instructions, course registration dates and academic announcements.', profile: 'returning' },
  { icon: '👋', title: 'Visitor or parent', description: 'Use the directory as a starting point and confirm appointments and office locations before travelling.' }
];

// The first menu picks the category; the second menu only offers the levels that belong to it.
const studentGroups = {
  new: { label: 'New intake', levels: ['ND 1', 'HND 1'] },
  returning: { label: 'Returning student', levels: ['ND 2', 'HND 2'] }
};

// These lists follow what past YABATECH registration notices typically asked for. They are a planning aid:
// the College can change them every session, so always confirm on the official portal.
const newIntakeSteps = [
  ['Confirm your admission', 'Check the admission list or portal for your name, then follow the current official instructions for your admission.'],
  ['Pay the acceptance fee', 'Use the official payment portal, then print the receipt (Remita) and keep it safe.'],
  ['Complete online screening (e-screening)', 'Log in to the portal, update your biodata and upload your documents.'],
  ['Wait for online clearance', 'Check the portal regularly. Once you are cleared, print your clearance slip.'],
  ['Physical clearance at the Admissions Office', 'Go with your clearance slip and the original documents when the College schedules you.'],
  ['Pre-entry medical screening', 'Complete the medical screening and keep the receipt.'],
  ['Pay school fees', 'Pay only after clearance, using the approved fee schedule and the official payment channel.'],
  ['Matriculation number and course registration', 'Generate your matric number, then register your courses on the student portal.'],
  ['Student identity card', 'Check the current ID card capture and collection procedure.'],
  ['Final confirmation', 'Keep copies of receipts and completed forms, and confirm that your registration is complete.']
];
const hndIntakeSteps = newIntakeSteps.map((step, index) => index === 2
  ? ['Complete online screening (e-screening)', 'Log in to the portal, update your biodata and upload your documents, including your ND result, transcript payment evidence and Industrial Training (IT) letter.']
  : step);
const returningSteps = [
  ['Check dates and fee instructions', 'Read the latest official announcements for your level: fee schedule, registration dates and deadlines.'],
  ['Pay school fees', 'Use the approved fee schedule and the official payment channel, and keep every receipt.'],
  ['Log in to the student portal', 'Use your matriculation number and your own password. Never share your password.'],
  ['Register your courses', 'Choose your approved course list for the semester, submit it, and print the course form.'],
  ['Departmental registration and levies', 'Confirm any department fees or instructions with your department office.'],
  ['Student identity card', 'Check how to validate or replace your ID card for this session.'],
  ['Final-year requirements (if you are graduating)', 'Ask your department about your project, final clearance and alumni dues, and when each is due.'],
  ['Final confirmation', 'Keep copies of receipts and printouts, and confirm that your registration is complete.']
];

const newIntakeCommonDocuments = [
  'Acceptance fee receipt (Remita printout)',
  'O’Level result(s) and the result-verification printout (WAEC / NECO / NABTEB)',
  'Secondary school testimonial',
  'Birth certificate or age declaration',
  'Two reference letters from a recognised authority',
  'Data form / biodata printout from the portal',
  'Payment history and other payment receipts',
  'Medical screening receipt',
  'Clearance slip (print it after online clearance)',
  'Recent passport photographs',
  'Local government / state of origin certificate (if requested)'
];
const stepsByProfile = {
  'new|ND 1': newIntakeSteps,
  'new|HND 1': hndIntakeSteps,
  'returning|ND 2': returningSteps,
  'returning|HND 2': returningSteps
};
const documentsByProfile = {
  'new|ND 1': ['JAMB ND admission letter or admission evidence', ...newIntakeCommonDocuments],
  'new|HND 1': ['ND result (statement of result)', 'Evidence of payment for your ND transcript', 'ND certificate receipt (if requested)', 'Industrial Training (IT) completion letter', ...newIntakeCommonDocuments],
  'returning|ND 2': [
    'Statement of result for your ND 1 session', 'School fees payment receipt for this session', 'Course registration printout (approved course list)',
    'Student ID card', 'Department levy receipts (if any)', 'SIWES / Industrial Training documents (if your programme requires them)',
    'Final-year clearance items when requested (project fee, alumni dues)', 'Recent passport photographs'],
  'returning|HND 2': [
    'Statement of result for your HND 1 session', 'School fees payment receipt for this session', 'Course registration printout (approved course list)',
    'Student ID card', 'Department and project fee receipts (if any)',
    'Final-year clearance items when requested (project fee, alumni dues)', 'Recent passport photographs']
};

const directory = [
  ['Admissions Office', 'Admission enquiries, application status and admission documentation.', 'Confirm the current office location.'],
  ['Bursary', 'Fee schedules, payment queries and financial clearance.', 'Use only payment channels confirmed by the College.'],
  ['Registry / Academic Records', 'Student records, document verification and academic documentation.', 'Confirm the correct unit for your request.'],
  ['Medical Centre', 'Student health services and medical-screening enquiries.', 'Check opening hours and current requirements.'],
  ['ICT Centre / Portal Support', 'Student portal access and technical support.', 'Never share your password or one-time codes.'],
  ['Library', 'Study resources, library access and research support.', 'Confirm access and borrowing rules.'],
  ['Student Affairs', 'Student welfare, campus support and student-life enquiries.', 'Confirm the responsible office for your issue.'],
  ['Department Office', 'Departmental announcements, course guidance and academic queries.', 'Contact your own department for course-specific instructions.'],
  ['School / Faculty Office', 'School-level academic administration and general enquiries.', 'Exact names and arrangements may vary.']
];

// ===== Directory help cards =====
// What students see when they click an office. Edit the words freely.
// links: add or replace ['Button text', 'https://address'] pairs. place: a map location id from the list at the top of this file.
// Sources: official YABATECH unit pages and the CITM 2023/2024 registration guide (checked December 2026). Confirm before each session.
const directoryHelp = {
  'Admissions Office': {
    come: 'You need help with admission lists, screening, clearance, deferment or your student ID card.',
    steps: ['Pay the acceptance fee on the portal and print the receipt.', 'Complete e-screening, then print your clearance slip once you are cleared.', 'Take your slip and documents to your screening officer at Admissions.'],
    bring: 'Clearance slip, acceptance fee receipt, O’Level result, JAMB admission letter or ND result, birth certificate, testimonial and two reference letters (originals and photocopies).',
    links: [['Admissions page', 'https://units.yabatech.edu.ng/index.php?unitid=352&haid=91bd1df0109eaf3432890ae1d87f0530&skid=352'], ['Student portal', 'https://portal.yabatech.edu.ng']]
  },
  'Bursary': {
    come: 'You have a question about school fees, a payment or financial clearance.',
    steps: ['Log in to the portal before paying school fees.', 'Write down your Remita (RRR) number.', 'Print and keep your receipt.'],
    bring: 'Matric or application number, Remita (RRR) number and payment receipt.',
    links: [['Payments page', 'https://yabatech.edu.ng/schfee.php']],
    place: 'bursary'
  },
  'Registry / Academic Records': {
    come: 'You need a transcript, a statement of result or result verification.',
    steps: ['For a transcript, start with the online application.', 'For a statement of result, ask your department: Academic Records signs it and the department gives it out.'],
    bring: 'Matric number, your programme and year, and any payment receipt.',
    links: [['Academic Records page', 'https://units.yabatech.edu.ng/index.php?unitid=359&haid=f53a2c1aca7c1e08923a4547842c264a&skid=359'], ['Apply for transcript', 'https://portal.yabatech.edu.ng/transcript/']],
    place: 'bursary'
  },
  'Medical Centre': {
    come: 'You feel unwell or need medical screening.',
    steps: ['Consultations are from 8:00 am to 4:00 pm.', 'Emergencies are attended to at any time.'],
    bring: 'Student ID card or admission evidence, and your screening receipt if you have one.',
    links: [['Medical Services page', 'https://units.yabatech.edu.ng/index.php?unitid=13&haid=3f8117c09afe49e75215ba35f1b04e60&skid=13']],
    place: 'new-medical'
  },
  'ICT Centre / Portal Support': {
    come: 'You cannot log in, your portal details are wrong or a portal page is not working.',
    steps: ['New applicants sign in to the applicant portal with their JAMB or YCT application number.', 'Students sign in with their matric number.', 'The Centre for Information Technology and Management (CITM) runs the portal.'],
    bring: 'Matric or application number and a screenshot of the error. Never share your password.',
    links: [['Student portal', 'https://portal.yabatech.edu.ng'], ['CITM page', 'https://units.yabatech.edu.ng/index.php?haid=7b314f641efa15f1e661a26f52ab82a5&unitid=6']]
  },
  'Library': {
    come: 'You want to register, borrow books or use e-resources and the computer lab.',
    steps: ['Students and staff register with Reader’s Services.', 'Ask about the E-Resource Centre for online journals.'],
    bring: 'Student ID card or proof of registration.',
    links: [['Library website', 'https://library.yabatech.edu.ng/']],
    place: 'library'
  },
  'Student Affairs': {
    come: 'You need help with hostel, clubs, scholarships, counselling, sports or NYSC mobilisation (full-time HND).',
    steps: ['Say which service you need: Welfare, Counselling, Sports or NYSC.'],
    bring: 'Student ID card and any letter or form linked to your request.',
    links: [['Students’ Affairs page', 'https://units.yabatech.edu.ng/index.php?unitid=354&haid=f4fe28f7dd11f440abd5299a9c0c978b&skid=354']],
    place: 'student-affairs'
  },
  'Department Office': {
    come: 'You have a question about courses, lectures, results or departmental registration.',
    steps: ['Go to your own department.', 'Ask your course adviser before changing your course list.'],
    bring: 'Matric number, course form and fee receipt.',
    links: []
  },
  'School / Faculty Office': {
    come: 'Your issue concerns your whole School, or your department has referred you.',
    steps: ['New students submit their files to the School Officer after course registration.'],
    bring: 'Your registration file and printouts.',
    links: []
  }
};

const faqs = [
  ['Where can I confirm admission requirements?', 'Use the official YABATECH portal and current admission notices. Requirements may differ by programme and admission year.'],
  ['How do I know which documents to bring?', 'Follow the current instructions for your admission category and ask the relevant office if anything is unclear. This checklist is only a general reminder.'],
  ['Can I pay school fees through this website?', 'No. This project does not collect payments. Use only payment instructions and channels verified through official College sources.'],
  ['Are the map pins exact?', 'Not yet. The current coordinates are development samples and must be checked against actual campus locations.'],
  ['Does the route tool work without a Google Maps API key?', 'The page still loads, but interactive map routing requires a valid, restricted Google Maps JavaScript API key.'],
  ['Are the events listed official?', 'The current event cards are examples. Replace them with confirmed events, dates, venues and official source links before publication.'],
  ['Can I use this page on my phone?', 'Yes. The layout is responsive for desktop and mobile screens.'],
  ['Who should I contact about a portal problem?', 'Use the College’s official ICT or student portal support channel. Do not share passwords or verification codes.']
];

// Demo events: replace these sample records with verified event information before public use.
const events = [
  { title: 'New Student Orientation', date: '2026-11-02T09:00:00', venue: 'Venue to be confirmed', type: 'DEMO EVENT', description: 'Sample event card. Confirm the actual date, venue and details with the College.' },
  { title: 'Student Skills Workshop', date: '2026-11-12T10:00:00', venue: 'Venue to be confirmed', type: 'DEMO EVENT', description: 'Sample event card for a student workshop or seminar announcement.' },
  { title: 'Campus Club Showcase', date: '2026-11-20T12:00:00', venue: 'Venue to be confirmed', type: 'DEMO EVENT', description: 'Sample event card for clubs, societies and student activities.' }
];

// What the student picked and ticked. Ticks are kept separately for each category + level and saved in this browser.
const GUIDE_STORAGE_KEY = 'yct-guide-v1';
const guideState = { type: '', level: '', steps: {}, docs: {} };
let activeStudentType = '';

function profileKey() { return guideState.type && guideState.level ? `${guideState.type}|${guideState.level}` : ''; }
function currentSteps() { return stepsByProfile[profileKey()] || []; }
function currentDocuments() { return documentsByProfile[profileKey()] || []; }
function ticked(kind) { const key = profileKey(); return new Set((guideState[kind][key] || [])); }
function saveGuideState() { try { window.localStorage.setItem(GUIDE_STORAGE_KEY, JSON.stringify(guideState)); } catch (error) { /* private mode: it just will not be remembered */ } }

function loadGuideState() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(GUIDE_STORAGE_KEY) || 'null');
    if (!saved || !studentGroups[saved.type]) return;
    guideState.type = saved.type;
    guideState.level = studentGroups[saved.type].levels.includes(saved.level) ? saved.level : '';
    ['steps', 'docs'].forEach(kind => Object.entries(saved[kind] || {}).forEach(([key, list]) => {
      const total = (kind === 'steps' ? stepsByProfile : documentsByProfile)[key];
      if (total && Array.isArray(list)) guideState[kind][key] = list.filter(index => Number.isInteger(index) && index >= 0 && index < total.length);
    }));
  } catch (error) { /* ignore a damaged or unavailable store */ }
}
let toastTimeout;

function el(id) { return document.getElementById(id); }

// Welcome message: tries to autoplay (browsers may block audible autoplay) and shows a live
// frequency display that follows the audio's highs and lows while it plays.
const welcomeAudio = el('welcome-audio');
const audioStatus = el('audio-status');
const visualizer = el('audio-visualizer');

function setAudioStatus(text) { if (audioStatus) { audioStatus.textContent = text || ''; audioStatus.hidden = !text; } }

let audioContext = null, analyser = null, frequencyData = null, visualizerConnected = false, visualizerRunning = false;
const BAR_COUNT = 28;

function sizeVisualizer() {
  if (!visualizer) return;
  const ratio = window.devicePixelRatio || 1, box = visualizer.getBoundingClientRect();
  visualizer.width = Math.max(1, Math.round((box.width || 260) * ratio));
  visualizer.height = Math.max(1, Math.round((box.height || 44) * ratio));
}

function drawVisualizer() {
  if (!visualizer) return;
  const canvas = visualizer.getContext('2d');
  if (!canvas) return;
  const width = visualizer.width, height = visualizer.height, middle = height / 2;
  const playing = welcomeAudio && !welcomeAudio.paused && !welcomeAudio.ended;
  const live = playing && visualizerConnected;
  if (live) analyser.getByteFrequencyData(frequencyData);

  canvas.clearRect(0, 0, width, height);
  const step = width / BAR_COUNT, barWidth = Math.max(2, step * 0.55);
  const gradient = canvas.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, '#3fae45'); gradient.addColorStop(0.5, '#0b7010'); gradient.addColorStop(1, '#3fae45');
  canvas.lineCap = 'round'; canvas.lineWidth = barWidth;

  for (let i = 0; i < BAR_COUNT; i++) {
    let level = 0;
    if (live) {                                   // low bars = bass, high bars = treble (log-spaced bins)
      const first = Math.floor(Math.pow(i / BAR_COUNT, 1.7) * 63) + 1;
      const last = Math.max(first + 1, Math.floor(Math.pow((i + 1) / BAR_COUNT, 1.7) * 63) + 1);
      let sum = 0; for (let bin = first; bin < last; bin++) sum += frequencyData[bin];
      level = Math.min(1, Math.pow(sum / (last - first) / 255, 1.15) * 1.25);
    }
    const half = Math.max(live ? barWidth / 2 : barWidth / 2, level * (height / 2 - barWidth / 2));
    const x = step * i + step / 2;
    canvas.strokeStyle = live ? gradient : '#a9cfab';
    canvas.beginPath(); canvas.moveTo(x, middle - half); canvas.lineTo(x, middle + half); canvas.stroke();
  }
  if (playing) window.requestAnimationFrame(drawVisualizer); else visualizerRunning = false;
}

function startVisualizerLoop() { if (!visualizerRunning) { visualizerRunning = true; window.requestAnimationFrame(drawVisualizer); } }

// Connects the audio to an analyser. Done only once the browser lets the audio engine run
// (after a click/tap/key), because routing audio through a suspended engine would mute it.
async function attachVisualizer() {
  if (visualizerConnected || !welcomeAudio || !visualizer) return;
  if (!/^https?:$/.test(window.location.protocol)) return;          // a file:// page would be muted by browser security rules
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) return;
  try {
    audioContext = audioContext || new AudioEngine();
    if (audioContext.state !== 'running') await Promise.race([audioContext.resume(), new Promise(resolve => window.setTimeout(resolve, 400))]);
    if (audioContext.state !== 'running') return;                    // try again after the next user gesture
    const source = audioContext.createMediaElementSource(welcomeAudio);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.78;
    source.connect(analyser); analyser.connect(audioContext.destination);
    frequencyData = new Uint8Array(analyser.frequencyBinCount);
    visualizerConnected = true;
    if (!welcomeAudio.paused) startVisualizerLoop();
  } catch (error) { /* the audio itself keeps playing normally without the display */ }
}

if (welcomeAudio) {
  sizeVisualizer(); drawVisualizer();
  window.addEventListener('resize', () => { sizeVisualizer(); if (!visualizerRunning) drawVisualizer(); });
  welcomeAudio.addEventListener('play', () => { setAudioStatus(''); attachVisualizer(); startVisualizerLoop(); });
  ['pause', 'ended'].forEach(name => welcomeAudio.addEventListener(name, () => window.setTimeout(drawVisualizer, 60)));

  const playWelcomeAudio = () => {
    const playAttempt = welcomeAudio.play();
    if (playAttempt && typeof playAttempt.then === 'function') {
      playAttempt.catch(() => setAudioStatus('Your browser blocked automatic playback. Press play, or tap the page once to retry.'));
    }
  };
  playWelcomeAudio();
  const retryOnGesture = () => {
    if (welcomeAudio.paused && !welcomeAudio.ended && welcomeAudio.currentTime === 0) playWelcomeAudio();
    attachVisualizer();
    if (visualizerConnected) { ['pointerdown', 'keydown', 'touchstart'].forEach(name => document.removeEventListener(name, retryOnGesture)); }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach(name => document.addEventListener(name, retryOnGesture, { passive: true }));
  welcomeAudio.addEventListener('error', () => setAudioStatus('Welcome audio files were not found. Add welcome_mp3.mp3 or welcome_wav.wav to the audios folder.'));
}

function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
function showToast(message) {
  const toast = el('toast'); toast.textContent = message; toast.classList.add('visible');
  window.clearTimeout(toastTimeout); toastTimeout = window.setTimeout(() => toast.classList.remove('visible'), 2600);
}

function renderStudentTypes() {
  el('student-type-grid').innerHTML = studentTypes.map((item, index) => {
    const selected = item.profile ? item.profile === guideState.type : activeStudentType === item.title;
    return `
    <button type="button" class="student-card ${selected ? 'selected' : ''}" data-student-type="${index}" aria-pressed="${selected}">
      <span class="card-icon">${item.icon}</span><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.description)}</span>
    </button>`;
  }).join('');
  document.querySelectorAll('[data-student-type]').forEach(button => button.addEventListener('click', () => {
    const item = studentTypes[Number(button.dataset.studentType)];
    activeStudentType = item.title;
    if (item.profile) setProfile('type', item.profile);          // the matching cards also fill in the category menu
    else renderStudentTypes();
    showToast(`Guide selected: ${item.title}`);
  }));
}

// ---- the two linked menus (category -> level), shown in both the Student guide and the Checklist sections ----
function profileSummary() {
  return profileKey()
    ? `Showing the steps and documents for: ${studentGroups[guideState.type].label} · ${guideState.level}. These follow past registration notices, so confirm the current list on the official portal.`
    : 'Choose your category, then your level, to see only the steps and documents that apply to you.';
}

function renderProfilePickers() {
  const active = document.activeElement && document.activeElement.dataset ? { host: document.activeElement.closest('[data-picker]')?.id, field: document.activeElement.dataset.profile } : null;
  const levels = guideState.type ? studentGroups[guideState.type].levels : [];
  document.querySelectorAll('[data-picker]').forEach(host => {
    host.innerHTML = `
      <div class="profile-picker">
        <label>Student category
          <select data-profile="type">
            <option value="">Choose category</option>
            ${Object.entries(studentGroups).map(([key, group]) => `<option value="${key}" ${guideState.type === key ? 'selected' : ''}>${escapeHtml(group.label)}</option>`).join('')}
          </select>
        </label>
        <label>Level
          <select data-profile="level" ${guideState.type ? '' : 'disabled'}>
            <option value="">${guideState.type ? 'Choose level' : 'Choose a category first'}</option>
            ${levels.map(level => `<option value="${level}" ${guideState.level === level ? 'selected' : ''}>${level}</option>`).join('')}
          </select>
        </label>
      </div>
      <p class="profile-note" aria-live="polite">${escapeHtml(profileSummary())}</p>`;
  });
  document.querySelectorAll('[data-profile]').forEach(select => select.addEventListener('change', () => setProfile(select.dataset.profile, select.value)));
  if (active && active.host && active.field) { const back = document.querySelector(`#${active.host} [data-profile="${active.field}"]`); if (back && !back.disabled) back.focus(); }
}

function setProfile(field, value) {
  if (field === 'type') {
    guideState.type = studentGroups[value] ? value : '';
    if (!guideState.type || !studentGroups[guideState.type].levels.includes(guideState.level)) guideState.level = '';     // levels differ between categories
  } else if (studentGroups[guideState.type] && studentGroups[guideState.type].levels.includes(value)) {
    guideState.level = value;
  } else { guideState.level = ''; }
  saveGuideState();
  renderProfilePickers(); renderStudentTypes(); renderSteps(); renderDocuments();
}

function renderSteps() {
  const steps = currentSteps(), done = ticked('steps');
  const box = el('steps-list');
  if (!steps.length) {
    box.innerHTML = '<p class="notice">Choose your student category and level above to see the registration steps that apply to you.</p>';
    el('progress-label').textContent = 'Choose category and level';
    el('progress-bar').style.width = '0%';
    return;
  }
  box.innerHTML = steps.map((step, index) => `
    <label class="step-row ${done.has(index) ? 'complete' : ''}">
      <input type="checkbox" data-step="${index}" ${done.has(index) ? 'checked' : ''}>
      <span class="step-number">${done.has(index) ? '✓' : index + 1}</span>
      <span class="step-copy"><strong>${escapeHtml(step[0])}</strong><small>${escapeHtml(step[1])}</small></span>
    </label>`).join('');
  box.querySelectorAll('[data-step]').forEach(input => input.addEventListener('change', () => toggleTick('steps', Number(input.dataset.step), input.checked)));
  el('progress-label').textContent = `${done.size} of ${steps.length} complete`;
  el('progress-bar').style.width = `${done.size / steps.length * 100}%`;
}

function renderDocuments() {
  const docs = currentDocuments(), done = ticked('docs');
  const box = el('documents-list');
  if (!docs.length) {
    box.innerHTML = '<p class="notice">Choose your student category and level above to see the documents that apply to you.</p>';
    el('docs-count').textContent = '0 ready'; el('docs-percent').textContent = '0%';
    el('docs-ring').style.setProperty('--progress', '0deg');
    el('docs-summary').textContent = 'Your list appears here once you choose a category and level.';
    return;
  }
  box.innerHTML = docs.map((name, index) => `
    <label class="document-row ${done.has(index) ? 'complete' : ''}"><input type="checkbox" data-document="${index}" ${done.has(index) ? 'checked' : ''}><span>${escapeHtml(name)}</span></label>`).join('');
  box.querySelectorAll('[data-document]').forEach(input => input.addEventListener('change', () => toggleTick('docs', Number(input.dataset.document), input.checked)));
  const percent = Math.round(done.size / docs.length * 100);
  el('docs-count').textContent = `${done.size} ready`; el('docs-percent').textContent = `${percent}%`;
  el('docs-ring').style.setProperty('--progress', `${percent * 3.6}deg`);
  el('docs-summary').textContent = done.size === docs.length
    ? 'Everything on this list is ticked. Confirm the official requirements before you go.'
    : `${done.size} of ${docs.length} items marked ready for ${studentGroups[guideState.type].label} · ${guideState.level}.`;
}

function toggleTick(kind, index, isOn) {
  const key = profileKey(), set = ticked(kind);
  isOn ? set.add(index) : set.delete(index);
  guideState[kind][key] = [...set].sort((a, b) => a - b);
  saveGuideState();
  kind === 'steps' ? renderSteps() : renderDocuments();
}

function directoryCard(item) {
  const [name, description, note] = item;
  const icon = ['📋','💳','📁','🏥','💻','📚','🤝','🎓','🏢'][directory.indexOf(item)];
  return `<button type="button" class="directory-card" data-office="${escapeHtml(name)}" aria-haspopup="dialog"><span class="card-icon" aria-hidden="true">${icon}</span><span class="directory-name">${escapeHtml(name)}</span><span class="directory-text">${escapeHtml(description)}</span><small>${escapeHtml(note)}</small></button>`;
}

// The pop-up is built once and refilled for whichever office was clicked.
const officeDialog = document.createElement('dialog');
officeDialog.className = 'office-dialog';
officeDialog.setAttribute('aria-labelledby', 'office-title');
document.body.appendChild(officeDialog);

function openOffice(name) {
  const help = directoryHelp[name];
  if (!help) return;
  const links = help.links.map(([label, url]) => `<a class="button button-small" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`).join('');
  const map = help.place ? `<button type="button" class="button button-small" data-place="${help.place}">Show on map</button>` : '';
  officeDialog.innerHTML = `<h3 id="office-title">${escapeHtml(name)}</h3>
    <p><strong>Come here if:</strong> ${escapeHtml(help.come)}</p>
    <p><strong>What to do:</strong></p><ol>${help.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
    <p><strong>Bring:</strong> ${escapeHtml(help.bring)}</p>
    <p class="office-contact">General College line: <a href="tel:+2347037431055">+234 703 743 1055</a><br>Email: <a href="mailto:registrar@yabatech.edu.ng">registrar@yabatech.edu.ng</a></p>
    <div class="office-actions">${map}${links}<button type="button" class="text-button" data-close>Close</button></div>`;
  officeDialog.showModal();
  officeDialog.scrollTop = 0;
}

officeDialog.addEventListener('click', event => {
  if (event.target === officeDialog || event.target.closest('[data-close]')) { officeDialog.close(); return; }
  const mapButton = event.target.closest('[data-place]');
  if (!mapButton) return;
  officeDialog.close();
  const destination = el('destination');
  destination.value = mapButton.dataset.place;
  destination.dispatchEvent(new Event('change'));
  destination.closest('section').scrollIntoView({ behavior: 'smooth' });
  showToast('Destination selected. Choose where you are starting from.');
});

function renderDirectory(filter = '') {
  const query = filter.trim().toLowerCase();
  const filtered = directory.filter(item => item.join(' ').toLowerCase().includes(query));
  el('directory-grid').innerHTML = filtered.length ? filtered.map((item, index) => `
    ${directoryCard(item)}`).join('') : '<p class="notice">No matching service found. Try another search.</p>';
}

function renderFaqs() {
  el('faq-list').innerHTML = faqs.map((item, index) => `<details class="faq-item"><summary>${escapeHtml(item[0])}</summary><p>${escapeHtml(item[1])}</p></details>`).join('');
}

function renderEvents() {
  el('events-grid').innerHTML = events.map((event, index) => `
    <article class="event-card"><div class="event-meta"><span class="status-pill demo-pill">${escapeHtml(event.type)}</span><span>${new Date(event.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
      <h3>${escapeHtml(event.title)}</h3><p>${escapeHtml(event.description)}</p><div class="event-footer"><span>📍 ${escapeHtml(event.venue)}</span><strong id="countdown-${index}">Countdown loading…</strong></div></article>`).join('');
  updateCountdowns();
}
function updateCountdowns() {
  events.forEach((event, index) => {
    const target = new Date(event.date).getTime(), difference = target - Date.now(), output = el(`countdown-${index}`); if (!output) return;
    if (difference <= 0) { output.textContent = 'Date passed / update event'; return; }
    const days = Math.floor(difference / 86400000), hours = Math.floor((difference % 86400000) / 3600000);
    output.textContent = `${days}d ${hours}h to demo date`;
  });
}

function populateLocationSelects() {
  ['source', 'destination'].forEach(id => {
    const select = el(id);
    if (id === 'source') { const me = document.createElement('option'); me.value = '__current__'; me.textContent = 'Me (my location)'; select.appendChild(me); }
    [...campusLocations].sort((a, b) => a.name.localeCompare(b.name)).forEach(location => { const option = document.createElement('option'); option.value = location.id; option.textContent = location.name; select.appendChild(option); });
  });
}

el('route-form').addEventListener('submit', event => {
  event.preventDefault();
  const source = el('source').value, destination = el('destination').value;
  if (!source || !destination) { el('route-result').textContent = 'Please choose both a starting point and a destination.'; return; }
  if (source === destination) { el('route-result').textContent = 'Choose two different locations to request a route.'; return; }
  renderAudioGuide();
  if (typeof window.startTracking === 'function') window.startTracking();      // asks for location access immediately
  if (typeof window.requestCampusRoute === 'function') { window.requestCampusRoute(source, destination); }      // opens the map, draws the route, writes the directions
  else {
    const a = campusLocations.find(item => item.id === source), b = campusLocations.find(item => item.id === destination);
    el('route-result').innerHTML = `<strong>Route preview</strong><br>From: ${escapeHtml(a.name)}<br>To: ${escapeHtml(b.name)}<br><br>The interactive map is not configured. No distance or walking time has been estimated. Configure the Maps API key and verify the campus coordinates to calculate a real route.`;
    el('route-result').classList.add('notice-warning');
  }
});

// Draws the route for the two chosen places. Used by the person / meeting-code tools and when the map finishes opening for a requested route.
function autoRoute() {
  const source = el('source').value, destination = el('destination').value;
  renderAudioGuide();
  if (source === '__current__' && typeof window.startTracking === 'function') window.startTracking();   // asks for location access
  if (!source || !destination) return;
  if (source === destination) { el('route-result').textContent = 'Choose two different locations to request a route.'; return; }
  if (typeof window.requestCampusRoute === 'function') window.requestCampusRoute(source, destination);
}
window.autoRoute = autoRoute;
// Choosing a start and a destination only prepares the route. Nothing opens or draws until "Find walking route" is pressed.
function onSelectionChange() {
  renderAudioGuide();
  const source = el('source').value, destination = el('destination').value;
  if (!source || !destination) return;
  el('route-result').textContent = source === destination
    ? 'Choose two different locations.'
    : 'Press “Find walking route” to see the route on the map and the directions.';
}
el('source').addEventListener('change', onSelectionChange);
el('destination').addEventListener('change', onSelectionChange);

el('use-location').addEventListener('click', () => {
  if (!navigator.geolocation) { showToast('This browser does not support location access.'); return; }
  showToast('Requesting your location permission…');
  el('source').value = '__current__';
  onSelectionChange();
  if (typeof window.startTracking === 'function') window.startTracking();   // asks for location access
  if (typeof window.loadMap === 'function') window.loadMap();               // shows the map and where you are (no route yet)
});

// ---- Place search: type a name, pick a match, then use it as your start or your destination ----
function normalizeText(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

// Every word you type must match something: a word start in the name (best), part of the name, or the category / description.
function scorePlace(location, tokens, whole) {
  const name = normalizeText(location.name), words = name.split(' ');
  const extra = normalizeText(`${location.category} ${location.description}`);
  let score = name === whole ? 100 : name.startsWith(whole) ? 80 : 0;
  for (const token of tokens) {
    if (words.some(word => word.startsWith(token))) score += 20;
    else if (name.includes(token)) score += 10;
    else if (extra.includes(token)) score += 3;
    else return 0;
  }
  return score + 1;
}

function choosePlace(location, role) {
  const select = el(role === 'start' ? 'source' : 'destination');
  const other = el(role === 'start' ? 'destination' : 'source');
  select.value = location.id;
  select.dispatchEvent(new Event('change'));                      // draws the route once both ends are chosen
  el('place-search-input').value = '';
  el('place-search-results').textContent = '';
  el('place-search-results').hidden = true;
  el('place-search-note').textContent = `${role === 'start' ? 'Starting point' : 'Destination'} set to ${location.name}. ` +
    (other.value ? 'Press “Find walking route” to see the route.' : `Now choose ${role === 'start' ? 'a destination' : 'a starting point'}, then press “Find walking route”.`);
}

function placeResultRow(location) {
  const row = document.createElement('li');
  row.dataset.id = location.id;
  const name = document.createElement('div'); name.className = 'place-name'; name.textContent = location.name;
  const meta = document.createElement('div'); meta.className = 'place-meta'; meta.textContent = location.category;
  const actions = document.createElement('div'); actions.className = 'place-actions';
  const start = document.createElement('button'); start.type = 'button'; start.textContent = '📍 Start here';
  const go = document.createElement('button'); go.type = 'button'; go.className = 'go'; go.textContent = '🎯 Go here';
  start.addEventListener('click', () => choosePlace(location, 'start'));
  go.addEventListener('click', () => choosePlace(location, 'destination'));
  actions.append(start, go);
  row.append(name, meta, actions);
  return row;
}

function renderPlaceResults() {
  const input = el('place-search-input'), list = el('place-search-results'), note = el('place-search-note');
  const whole = normalizeText(input.value);
  list.textContent = '';
  if (!whole) { list.hidden = true; note.textContent = ''; return; }
  const tokens = whole.split(' ');
  const matches = campusLocations
    .map(location => ({ location, score: scorePlace(location, tokens, whole) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.location.name.localeCompare(b.location.name));
  if (!matches.length) { list.hidden = true; note.textContent = `No place matches “${input.value.trim()}”. Try another word.`; return; }
  matches.slice(0, 8).forEach(item => list.appendChild(placeResultRow(item.location)));
  list.hidden = false;
  note.textContent = matches.length === 1
    ? '1 place found. Tap Start here or Go here.'
    : `${matches.length} places found${matches.length > 8 ? ' (showing the best 8; type more letters to narrow it down)' : ''}. Pick one, then tap Start here or Go here.`;
}

el('place-search-input').addEventListener('input', renderPlaceResults);
el('place-search-input').addEventListener('keydown', event => {
  const rows = [...el('place-search-results').querySelectorAll('li')];
  if (event.key === 'Enter') {
    event.preventDefault();                                       // Enter must not submit the route form
    if (rows.length === 1) choosePlace(campusLocations.find(location => location.id === rows[0].dataset.id), 'destination');
    else if (rows.length > 1) rows[0].querySelector('button').focus();
  } else if (event.key === 'Escape') { el('place-search-input').value = ''; renderPlaceResults(); }
});

// ---- Audio guide: notes are added by hand in js/audio-notes.js ---------------------
function audioNoteCard(note) {
  const card = document.createElement('div');
  card.className = 'audio-note';
  const title = document.createElement('strong'); title.textContent = note.title || 'Audio note'; card.appendChild(title);
  if (note.text) { const text = document.createElement('p'); text.textContent = note.text; card.appendChild(text); }
  const player = document.createElement('audio');
  player.controls = true; player.preload = 'none'; player.src = note.file;
  const problem = document.createElement('p'); problem.className = 'fine-print'; problem.hidden = true;
  problem.textContent = 'This audio file could not be loaded. Check its path in js/audio-notes.js.';
  player.addEventListener('error', () => { problem.hidden = false; });
  card.appendChild(player); card.appendChild(problem);
  return card;
}

function renderAudioGuide() {
  const box = el('audio-guide');
  if (!box) return;
  const notes = (window.audioNotes || []).filter(note => note && note.file && note.to);
  const source = el('source').value, destination = el('destination').value;
  box.textContent = '';
  const heading = document.createElement('h4'); heading.textContent = '🎧 Audio guide'; box.appendChild(heading);

  if (destination === '__person__') {
    const note = document.createElement('p'); note.className = 'fine-print'; note.textContent = 'Audio notes are available for campus places only.'; box.appendChild(note);
  } else if (!destination) {
    const hint = document.createElement('p'); hint.className = 'fine-print'; hint.textContent = 'Choose a destination to hear its audio note.'; box.appendChild(hint);
  } else {
    const routeNotes = notes.filter(note => note.from && note.from === source && note.to === destination);
    const placeNotes = notes.filter(note => !note.from && note.to === destination);
    const matches = [...routeNotes, ...placeNotes];
    if (matches.length) matches.forEach(note => box.appendChild(audioNoteCard(note)));
    else { const none = document.createElement('p'); none.className = 'fine-print'; none.textContent = 'No audio note has been added for this place yet.'; box.appendChild(none); }
  }

  if (notes.length) {
    const all = document.createElement('details'); all.className = 'audio-all';
    const summary = document.createElement('summary'); summary.textContent = `Browse all audio notes (${notes.length})`; all.appendChild(summary);
    notes.forEach(note => all.appendChild(audioNoteCard(note)));
    box.appendChild(all);
  }
}

el('reset-steps').addEventListener('click', () => { if (!profileKey()) { showToast('Choose your category and level first.'); return; } guideState.steps[profileKey()] = []; saveGuideState(); renderSteps(); showToast('Registration checklist reset.'); });
el('clear-documents').addEventListener('click', () => { if (!profileKey()) { showToast('Choose your category and level first.'); return; } guideState.docs[profileKey()] = []; saveGuideState(); renderDocuments(); showToast('Document checklist cleared.'); });
el('directory-search').addEventListener('input', event => renderDirectory(event.target.value));
el('directory-grid').addEventListener('click', event => {
  const card = event.target.closest('button[data-office]');
  if (card) openOffice(card.dataset.office);
});

// The sticky header is taller on phones/tablets (brand row + section tabs). Measure it so jumps to a
// section never leave its title hidden underneath.
const siteHeader = document.querySelector('.site-header');
function syncHeaderHeight() { if (siteHeader) document.documentElement.style.setProperty('--header-h', `${siteHeader.offsetHeight}px`); }
syncHeaderHeight();
window.addEventListener('resize', syncHeaderHeight);
window.addEventListener('orientationchange', () => window.setTimeout(syncHeaderHeight, 250));
window.addEventListener('load', syncHeaderHeight);
if ('ResizeObserver' in window && siteHeader) new ResizeObserver(syncHeaderHeight).observe(siteHeader);

// Highlight the tab for the section currently in view and keep that tab visible in the
// scrolling tab strip (phones and tablets show the section titles as swipeable tabs).
const primaryNav = el('primary-nav');
const navLinks = [...document.querySelectorAll('.primary-nav a')];
function centreActiveTab(link) {
  if (!primaryNav || primaryNav.scrollWidth <= primaryNav.clientWidth) return;
  const left = link.offsetLeft - (primaryNav.clientWidth - link.offsetWidth) / 2;
  if (primaryNav.scrollTo) primaryNav.scrollTo({ left, behavior: 'smooth' }); else primaryNav.scrollLeft = left;
}
function setActiveTab(hash) {
  navLinks.forEach(link => {
    const active = link.hash === hash;
    link.classList.toggle('active', active);
    if (active) { link.setAttribute('aria-current', 'true'); centreActiveTab(link); } else link.removeAttribute('aria-current');
  });
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) setActiveTab(`#${entry.target.id}`);
  }), { rootMargin: '-25% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
navLinks.forEach(link => link.addEventListener('click', () => setActiveTab(link.hash)));

populateLocationSelects(); renderAudioGuide(); loadGuideState(); renderProfilePickers(); renderStudentTypes(); renderSteps(); renderDocuments(); renderDirectory(); renderFaqs(); renderEvents();
window.setInterval(updateCountdowns, 60000);

// Back to top: scrolls the window itself instead of jumping to the sticky header (#top),
// which is what stopped the old link from working. Smooth unless the visitor prefers reduced motion.
function scrollToTop(event) {
  if (event) event.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' });
  if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
}
const floatingTop = el('floating-top');
if (floatingTop) {
  floatingTop.addEventListener('click', scrollToTop);
  const toggleFloatingTop = () => { floatingTop.hidden = window.scrollY < 600; };
  window.addEventListener('scroll', toggleFloatingTop, { passive: true });
  toggleFloatingTop();
}
