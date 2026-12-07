
// Web-page quizzes (L8 onwards) are included in the campus tabs too (added 7 Dec 2026)
const WEB9_LEVELS = ['ALL', 'ALL', 'MOST', 'MOST', 'MOST', 'MOST', 'SOME', 'SOME'];
RETESTS['L9-ENTRY'] = 'L8-EXIT'; RETESTS['L10-ENTRY'] = 'L9-EXIT'; RETESTS['L11-ENTRY'] = 'L10-EXIT';
function allRoutines9_() { return ROUTINES.concat(typeof WEB_ROUTINES !== 'undefined' ? WEB_ROUTINES : []); }
