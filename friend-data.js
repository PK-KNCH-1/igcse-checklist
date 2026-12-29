/* Friend copy only (loaded after data.js): friends take Tamil, French or Hindi, so that subject is
   "Second language" here; and some take English as a Second Language, so the model exam lists ESL too. */
(() => {
  const sl = SUBJECTS.find((s) => s.id === 'tamil');
  sl.name = 'Second language';
  sl.code = 'SL';
  sl.inline = 'the second language';

  const own = SCHOOL_EXAMS.filter((x) => x.s !== 'tamil' && x.s !== 'eng');
  const shared = [
    // Model Exam I
    { x: 'm1', date: '2026-11-02', at: '09:00', s: 'eng', p: 'p1', title: 'Paper 1 (FLE or ESL)', short: 'P1', time: '9:00–11:00 am', dur: '2h' },
    { x: 'm1', date: '2026-11-03', at: '09:00', s: 'tamil', p: 'p1', title: 'Tamil', short: '', time: 'Paper 1 9:00–11:00 am, Paper 2 11:15 am–1:15 pm' },
    { x: 'm1', date: '2026-11-03', at: '09:00', s: 'tamil', p: 'p1', title: 'French', short: '', time: 'Paper 2 9:00–10:00 am, Paper 4 10:15–11:15 am, Paper 1 11:45 am–12:30 pm' },
    { x: 'm1', date: '2026-11-03', at: '09:00', s: 'tamil', p: 'p1', title: 'Hindi', short: '', time: 'Paper 1 9:00–11:00 am, Paper 2 11:15 am–12 noon' },
    { x: 'm1', date: '2026-11-10', at: '12:30', s: 'eng', p: 'p2', title: 'FLE Paper 2', short: 'FLE P2', time: '12:30–2:30 pm', dur: '2h' },
    { x: 'm1', date: '2026-11-10', at: '13:30', s: 'eng', p: 'p2', title: 'ESL Listening', short: 'ESL Listening', time: '1:30–2:30 pm', dur: '1h' },
    // Model Exam II
    { x: 'm2', date: '2026-12-07', at: '09:00', s: 'eng', p: 'p1', title: 'Paper 1 (FLE or ESL)', short: 'P1', time: '9:00–11:00 am', dur: '2h' },
    { x: 'm2', date: '2026-12-10', at: '09:00', s: 'tamil', p: 'p1', title: 'Tamil', short: '', time: 'Paper 1 9:00–10:30 am, Paper 2 11:00 am–12:30 pm' },
    { x: 'm2', date: '2026-12-10', at: '09:00', s: 'tamil', p: 'p1', title: 'French', short: '', time: 'Paper 2 9:00–10:00 am, Paper 4 10:30–11:30 am, Paper 1 1:15–2:30 pm' },
    { x: 'm2', date: '2026-12-10', at: '09:00', s: 'tamil', p: 'p1', title: 'Hindi', short: '', time: 'Paper 1 9:00–11:00 am, Paper 2 1:15–2:00 pm' },
    { x: 'm2', date: '2026-12-14', at: '09:00', s: 'eng', p: 'p2', title: 'FLE Paper 2', short: 'FLE P2', time: '9:00–11:00 am', dur: '2h' },
    { x: 'm2', date: '2026-12-14', at: '09:15', s: 'eng', p: 'p2', title: 'ESL Listening', short: 'ESL Listening', time: '9:15–10:15 am', dur: '1h' },
    { x: 'm2', date: '2026-12-17', at: '13:00', s: 'tamil', p: 'p1', title: 'French Paper 3 (Speaking)', short: 'French speaking', time: '1:00–2:45 pm', dur: '1h 45m' },
    // Model Exam III
    { x: 'm3', date: '2027-01-04', at: '09:00', s: 'eng', p: 'p1', title: 'Paper 1 (FLE or ESL)', short: 'P1', time: '9:00–11:00 am', dur: '2h' },
    { x: 'm3', date: '2027-01-04', at: '12:30', s: 'eng', p: 'p2', title: 'FLE Paper 2', short: 'FLE P2', time: '12:30–2:30 pm', dur: '2h' },
    { x: 'm3', date: '2027-01-04', at: '13:00', s: 'eng', p: 'p2', title: 'ESL Listening', short: 'ESL Listening', time: '1:00–2:00 pm', dur: '1h' },
    { x: 'm3', date: '2027-01-12', at: '13:30', s: 'tamil', p: 'p1', title: 'French Paper 3 (Speaking)', short: 'French speaking', time: '1:30–2:00 pm', dur: '30m' },
    { x: 'm3', date: '2027-01-18', at: '09:00', s: 'tamil', p: 'p1', title: 'Tamil', short: '', time: 'Paper 1 9:00–10:30 am, Paper 2 11:00 am–12:30 pm' },
    { x: 'm3', date: '2027-01-18', at: '09:00', s: 'tamil', p: 'p1', title: 'French', short: '', time: 'Paper 2 9:00–10:00 am, Paper 4 10:15–11:15 am, Paper 1 1:30–2:30 pm' },
    { x: 'm3', date: '2027-01-18', at: '09:00', s: 'tamil', p: 'p1', title: 'Hindi', short: '', time: 'Paper 1 9:00–11:00 am, Paper 2 11:30 am–12:30 pm' },
  ];
  const all = own.concat(shared).sort((a, b) => a.date.localeCompare(b.date) || a.at.localeCompare(b.at));
  SCHOOL_EXAMS.splice(0, SCHOOL_EXAMS.length, ...all);
})();

/* Tamil Paper 1 is split into its seven questions on the main copy; here the subject also covers
   French and Hindi, whose papers are laid out differently, so it stays one paper. */
delete PAPER_PARTS.tamil_p1;

/* Revision units: English lists both FLE and ESL (each friend hides the one they don't take), and the
   second language gets skills shared by Tamil, French and Hindi; anything else can be added in the app. */
UNITS.eng[0].g = 'FLE Paper 1 Reading';
UNITS.eng[1].g = 'FLE Paper 2 Directed writing and composition';
UNITS.eng.push({ g: 'ESL (English as a Second Language)', u: [
  ['esl-read', 'Reading', ''], ['esl-notes', 'Note-making and summary', ''], ['esl-email', 'Informal writing (email)', ''],
  ['esl-formal', 'Formal writing (article, report, review or essay)', ''], ['esl-listen', 'Listening', ''],
] });
UNITS.tamil = [{ g: '', u: [
  ['sl-read', 'Reading comprehension', ''], ['sl-letter', 'Writing: letter, report, speech or dialogue', ''],
  ['sl-essay', 'Writing: essay', ''], ['sl-trans', 'Translation', ''], ['sl-listen', 'Listening', ''],
  ['sl-speak', 'Speaking', ''], ['sl-gram', 'Grammar and vocabulary', ''],
] }];
