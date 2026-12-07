/****************************************************************
 * WEB LESSON PAGES — Unit 11 (added Dec 2026)
 * The lesson page on jmteachingresources.netlify.app talks to this script.
 *  - doGet  ?lesson=L8  → class list + quiz questions (no answers)
 *  - doPost action=quiz     → marks the quiz, writes a row to Results
 *  - doPost action=progress → updates the "Web Progress" tab
 * Results rows look exactly like Google Form rows, so the Dashboard,
 * Ealing, Southall and Compare tabs pick them up automatically.
 *
 * SET-UP: Deploy ▸ New deployment ▸ Web app ▸ Execute as: Me ▸
 *         Who has access: Anyone. Paste the /exec URL into the page.
 * Do NOT run buildForms for L8: these quizzes live on the web page only.
 ****************************************************************/

const WEB_NOT_LISTED = 'My name is not in the list';
const WEB_CONF = ['1 · Guessed', '2 · Not sure', '3 · Fairly sure', '4 · Sure', '5 · Certain'];

const WEB_ROUTINES = [
  {
    code: 'L8-ENTRY', lesson: 'L8', stage: 'Entry', short: 'L8 Entry', web: true,
    title: 'Unit 11 · Lesson 8 · ENTRY — Exam activity stations (Activities 1–5)',
    intro: '10 minutes for the whole quiz. Every question has a 💡 hint. Read every word of the scenario line first. Your first attempt is the one that counts.',
    questions: [
      q('A1 Risk', 'Brook Café gives customers the Wi-Fi password. The till PC is on the same network.',
        'Which threat does this detail point to?',
        ['Unauthorised access to the till PC', 'A DDoS attack on the café website', 'A zero-day attack on the coffee machine', 'The manager deleting files by mistake'], 0,
        'Customers share the till PC\'s network, so anyone on the Wi-Fi could try to reach it. That is unauthorised access.',
        '💡 Who else is on the same network as the till?'),
      q('A1 Risk', 'You are filling in the risk assessment template.',
        'Which two things decide how serious a risk is?',
        ['The cost of the fix and staff skill', 'The attacker\'s name and location', 'Probability and size of loss', 'The number of PCs and network speed'], 2,
        'Risk severity = how likely it is (probability) combined with how bad it would be (size of loss).',
        '💡 How likely + how bad.'),
      q('A2 Plan', 'At Brook Café, 3 staff share one login on the till PC.',
        'Which protection matches this threat best?',
        ['Buy a faster router for the café and the till', 'Give each person their own login with MFA', 'Put a CCTV camera above the till and the door', 'Back up the menu and the prices every night'], 1,
        'The problem is a shared login. Separate logins show who did what, and MFA stops a stolen password working on its own.',
        '💡 Fix the login problem, not something else.'),
      q('A2 Plan', 'Measure: turn on automatic updates on the till PC.',
        'Which justification would get the most marks?',
        ['Updates are a good idea and every business should switch them on.', 'It is cheap, quick to set up and works on most office PCs today.', 'Microsoft recommends automatic updates for every computer it sells.', 'The till runs old software, so updates close holes malware uses.'], 3,
        'Top band links the measure to a detail in the scenario AND the threat it stops. That is a chain of reasoning.',
        '💡 Which one mentions the café\'s own situation and a threat?'),
      q('A3 Report', 'The café owner is not technical and has to approve the spending.',
        'Which sentence suits the management report best?',
        ['Deploy TOTP-based 2FA across all endpoints and admin accounts.', 'MFA is an authentication security control used by most businesses.', 'A code on your phone stops thieves using a stolen password.', 'Authentication factors include possession, knowledge and inherence.'], 2,
        'A management report is for a non-technical reader: plain English, and say what the measure does for the business.',
        '💡 Which one would your gran understand?'),
      q('A3 Report', 'The café keeps customer names and email addresses for a loyalty card.',
        'Which law makes the café protect this data?',
        ['UK GDPR and the Data Protection Act 2018', 'The Computer Misuse Act 1990', 'The Copyright, Designs and Patents Act 1988', 'The Health and Safety at Work Act 1974'], 0,
        'Personal data (names, emails) is protected by UK GDPR and the Data Protection Act 2018. The Computer Misuse Act is about the attacker\'s crime.',
        '💡 Which law is about personal data?'),
      q('A4 Forensics', '8:40am: a PC shows a ransom note. The manager wants to switch it off now.',
        'What should the investigator do first?',
        ['Switch it off straight away to stop the spread', 'Wipe it and restore last week\'s backup quickly', 'Run antivirus on it and delete the ransom note', 'Cut it off the network but leave it on'], 3,
        'Disconnecting stops the spread. Leaving it on keeps the evidence in RAM, which is lost when the power goes.',
        '💡 What is lost when the power goes off?'),
      q('A5 Incident', 'Log: 09:02 staff member clicks a fake "parcel" email link and types her password. 09:20 login from abroad. 10:05 £900 refund sent to an unknown account.',
        'What is the root cause?',
        ['The £900 refund sent to the account at 10:05', 'The phishing link clicked at 09:02', 'The login to her account from abroad at 09:20', 'The bank not stopping the payment in time'], 1,
        'Root cause = the first thing that went wrong. Everything after 09:02 happened because the password was phished.',
        '💡 Follow the log from the top. What started it?')
    ]
  },
  {
    code: 'L8-EXIT', lesson: 'L8', stage: 'Exit', short: 'L8 Exit', web: true,
    title: 'Unit 11 · Lesson 8 · EXIT — Same skills, new scenario: Riverside Dental',
    intro: '10 minutes for the whole quiz. New scenario: Riverside Dental Practice. Same skills as today\'s stations. Use what your group did on Miro.',
    objectives: [
      'T1: I can link a detail in the scenario to a threat',
      'T2: I can explain a measure with a chain of reasoning',
      'T3: I can write my answer in the exam template order',
      'T4: I can say which band an answer is in, and why'
    ],
    questions: [
      q('A1 Risk', 'Riverside Dental\'s reception PC still runs Windows 7, which no longer gets security updates.',
        'Which threat does this detail point to?',
        ['Someone stealing the PC from reception', 'Malware using known, unpatched holes', 'A DDoS attack on the practice website', 'Patients reading the screen at reception'], 1,
        'No more updates means known holes stay open, and malware is built to use them.',
        '💡 What do updates normally fix?'),
      q('A1 Risk', 'If patient records leaked, Riverside could be fined and lose patients\' trust.',
        'In the risk assessment template, this sentence describes…',
        ['the probability of it happening', 'the threat title in the first column', 'the mitigation that reduces the risk', 'the size of loss (impact)'], 3,
        'Fines and lost trust are the damage done, which is the size of loss / impact.',
        '💡 Is it about how likely, or how bad?'),
      q('A2 Plan', 'Dentists log in to the booking system from home with only a password.',
        'Which protection matches this best?',
        ['Add MFA to the booking system login', 'Fit a strong lock on the server room door', 'Buy a brand-new PC for the reception desk', 'Ban all staff from using email at work'], 0,
        'The risk is a stolen password being used from anywhere. MFA means a password alone is not enough.',
        '💡 Match the fix to the login.'),
      q('A2 Plan', 'Measure: encrypt the dentists\' laptops.',
        'Which justification would get the most marks?',
        ['Encryption is one of the strongest security controls there is.', 'Encryption is used by banks, hospitals and the government too.', 'Laptops leave the building, so a stolen one can\'t be read.', 'It comes free with Windows and takes only minutes to turn on.'], 2,
        'It links a scenario detail (laptops leave the building) to the threat (theft) and the result (data can\'t be read).',
        '💡 Look for detail → threat → result.'),
      q('A3 Report', 'The practice manager asks why MFA is worth £3 per user per month.',
        'Which sentence suits the management report best?',
        ['MFA adds a second authentication factor to every user login.', 'MFA is recognised as industry best practice for cloud software.', 'MFA uses time-based TOTP codes generated by an authenticator app.', 'For £3 a month, a stolen password alone can\'t open records.'], 3,
        'It answers the manager\'s question in plain English: cost against what it protects.',
        '💡 Which one talks about money and patients?'),
      q('A5 Incident', 'Riverside finds that patient data has been stolen.',
        'What must the practice usually do within 72 hours?',
        ['Change the practice\'s name and logo', 'Report the breach to the ICO', 'Delete all patient records', 'Buy new computers for every room'], 1,
        'Under UK GDPR, a personal data breach that puts people at risk must be reported to the ICO within 72 hours.',
        '💡 Who regulates personal data in the UK?'),
      q('A4 Forensics', 'The investigator copies the hard drive and creates a SHA-256 hash of the copy.',
        'Why make the hash?',
        ['To prove the copy has not been changed', 'To make the copy much faster to search later', 'To remove any malware hidden inside the copy', 'To hide the copy so other people cannot see it'], 0,
        'If the hash matches later, the evidence is exactly the same. That keeps it reliable in court.',
        '💡 Think of it as a fingerprint for the file.'),
      q('A5 Incident', 'Log: 14:10 a USB stick found in the car park is plugged into the reception PC. 14:12 antivirus alert ignored. 14:30 files start locking.',
        'Which recommendation is best linked to the evidence?',
        ['Buy faster computers for reception so files lock more slowly', 'Hire more receptionists so someone always watches the screens', 'Block USB sticks, train staff (14:10), act on alerts (14:12)', 'Move the reception desk further away from the front door'], 2,
        'Top-band recommendations point back to the evidence: each fix matches a time in the log.',
        '💡 Which one mentions the log times?')
    ]
  },
  {
    code: 'L9-ENTRY', lesson: 'L9', stage: 'Entry', short: 'L9 Entry', web: true,
    title: 'Unit 11 · Lesson 9 · ENTRY — Exam activity stations 2 (Activities 1–5)',
    intro: '10 minutes for the whole quiz. New scenario: Maple Bakery. Read every word of the scenario line first. Some questions have a detail that does not matter. Your first attempt is the one that counts.',
    questions: [
      q('A1 Risk', 'Maple Bakery: the server is in a locked back room. Staff use the password "maple123" for the till, email and online orders. The website is run by a large hosting company.',
        'Which risk is MOST likely to happen?',
        ['Someone guessing the shared password', 'Someone breaking into the back room', 'The hosting company going offline', 'A fire starting in the back room'], 0,
        'A simple password used everywhere is easy to guess, and one guess opens every system. The other details are already well protected.',
        '💡 Which detail is the weakest point?'),
      q('A1 Risk', 'Risk A: very likely, but would only cost £50. Risk B: very unlikely, but would close the business.',
        'Which statement is correct?',
        ['Risk A is always the more serious one', 'Risk B is always the more serious one', 'Neither needs to go in the assessment', 'Both could end up with a similar rating'], 3,
        'Risk = how likely × how bad. A high score on one and a low score on the other can give a similar overall rating, so you must justify both.',
        '💡 Risk is two things multiplied together.'),
      q('A2 Plan', 'Maple Bakery has £200 to spend. The biggest threat is the shared "maple123" password.',
        'Which plan fits the threat AND the budget?',
        ['Spend all £200 on a new firewall for the shop', 'Give each person their own password and turn on MFA', 'Put CCTV cameras over the till and front door', 'Buy a brand-new till with a bigger touch screen'], 1,
        'It fixes the real threat (one shared, weak password) and costs little. The others spend money on threats the scenario does not show.',
        '💡 Fix the threat in the scenario, within the money.'),
      q('A2 Plan', 'Measure: turn on MFA for all bakery staff.',
        'Which sentence shows the examiner you have thought about the downside?',
        ['MFA is the strongest login protection a business can buy.', 'MFA is used by banks, so it must be right for a bakery too.', 'Staff need a phone and 10 minutes of training, or get locked out.', 'MFA will stop every type of cyber attack on the bakery.'], 2,
        'Top-band plans give the cost, time or skill a measure needs, not just why it is good.',
        '💡 Which one admits a cost or a problem?'),
      q('A3 Report', 'The bakery owner can only afford ONE measure: MFA (£36 a year) or a cloud backup (£300 a year). Staff passwords were guessed twice last year. Nothing has ever been lost.',
        'Which recommendation would get the most marks?',
        ['Both are good measures, so the choice is up to you.', 'Choose MFA first: guessed passwords already happened twice, and it costs less.', 'Choose whichever one is the cheapest to set up this year.', 'Choose the backup, because backups are always important.'], 1,
        'It picks ONE, links it to evidence in the scenario, and compares cost. That is a justified recommendation.',
        '💡 Which one uses the scenario AND the money?'),
      q('A4 Forensics', 'A bakery laptop may hold evidence of a crime.',
        'Which order is correct?',
        ['Look through the files, then make a copy of the drive', 'Wipe the laptop, restore a backup, then write your notes', 'Photograph it, copy the drive, hash the copy, work on the copy', 'Work on the original drive, then hash it at the very end'], 2,
        'Record the scene, make a copy, hash it to prove it has not changed, and only ever work on the copy.',
        '💡 Never touch the original.'),
      q('A4 Forensics', 'An evidence laptop was left on a desk overnight. Nobody wrote down who had it.',
        'Why is this a problem?',
        ['The laptop battery will go flat overnight', 'It breaks the Computer Misuse Act 1990', 'The hash will take longer to make later', 'A court may not accept it as evidence'], 3,
        'The chain of custody is broken: nobody can prove the evidence was not changed overnight.',
        '💡 Think about chain of custody.'),
      q('A5 Incident', 'Log: 08:55 an "invoice" email attachment is opened. 09:10 the office kettle breaks. 09:30 files on the shared drive are locked and a ransom note appears.',
        'Which entry should the incident report leave out?',
        ['08:55 — the invoice attachment', '09:10 — the kettle', '09:30 — the locked files', 'None: every entry matters'], 1,
        'A top-band report only uses evidence linked to the attack. The kettle has nothing to do with it.',
        '💡 Which entry is not about computers?')
    ]
  },
  {
    code: 'L9-EXIT', lesson: 'L9', stage: 'Exit', short: 'L9 Exit', web: true,
    title: 'Unit 11 · Lesson 9 · EXIT — Same skills, new scenario: Hillside Vets',
    intro: '10 minutes for the whole quiz. New scenario: Hillside Vets. Same skills as today\'s stations. Use what your group did on Miro.',
    objectives: [
      'T1: I can pick out the details that matter and ignore the ones that don\'t',
      'T2: I can explain a measure with a chain of reasoning, including its cost or downside',
      'T3: I can recommend ONE option and say why not the other',
      'T4: I can say which band an answer is in, and why'
    ],
    questions: [
      q('A1 Risk', 'Hillside Vets: the vets\' laptops are encrypted. Bookings are backed up to the cloud every night. The reception PC is left unlocked every lunchtime in a busy waiting room.',
        'Which detail is the biggest risk?',
        ['The encrypted laptops', 'The nightly cloud backup', 'The unlocked reception PC', 'The busy waiting room'], 2,
        'The other details are protections, not threats. An unlocked PC in a public room lets anyone see or change records.',
        '💡 Two of these are protections.'),
      q('A1 Risk', 'Threat: someone uses the unlocked reception PC.',
        'Which sentence gives the best justified probability?',
        ['Likely, because hackers are everywhere these days.', 'Unlikely, because Hillside is only a small business.', 'Very likely, because cyber attacks are rising in the UK.', 'Likely, because it is unlocked daily in a busy room.'], 3,
        'The reason comes from the scenario itself, not a general fact about hackers.',
        '💡 Which reason uses the scenario?'),
      q('A2 Plan', 'Hillside has £150. Reception gets lots of fake emails pretending to be pet-food suppliers.',
        'Which plan fits the threat AND the budget?',
        ['Phishing training for reception plus an email filter', 'A new server for the main office in the back room', 'Encrypt the reception PC that already has a backup', 'CCTV cameras in the car park and the waiting room'], 0,
        'The threat is fake emails, so the fix must stop fake emails reaching staff or tricking them.',
        '💡 Match the fix to the emails.'),
      q('A2 Plan', 'Measure: the reception PC locks itself after 2 minutes.',
        'Which sentence would get the most marks?',
        ['Screen locks are a basic control every business should use.', 'Strangers can\'t use it at lunch; staff must log in again, a small cost.', 'Screen locks are free, so there is no downside at all.', 'It makes the reception PC much more secure than before.'], 1,
        'It links to the scenario (lunchtime), says how it reduces the risk, and admits the small downside.',
        '💡 Look for scenario + how + downside.'),
      q('A3 Report', 'Hillside can afford ONE: two-factor login (£30 a month) or a better backup. Ransomware locked a nearby vet\'s records last month. Hillside already has a nightly backup.',
        'Which recommendation is best justified?',
        ['Choose a better backup, because backups are always important.', 'Choose whichever one the staff like the most to use.', 'Choose two-factor login: the backup exists, logins are unprotected.', 'Choose both by asking the bank for a business loan.'], 2,
        'A top answer picks ONE and explains why not the other: a backup already exists, so the gap is the login.',
        '💡 What do they already have?'),
      q('A4 Forensics', 'The practice manager wants to wipe the infected reception PC today so reception can open.',
        'What should the investigator say?',
        ['Fine, as long as someone writes down the time', 'Copy and hash the drive first, then it can be wiped', 'Switch it off and on again before wiping it', 'Wipe it, then ask the police for advice later'], 1,
        'Once wiped, the evidence is gone for good. A hashed copy keeps the evidence safe and lets reception reopen.',
        '💡 How do you keep the evidence AND open on time?'),
      q('A5 Incident', 'Pet owners\' names, addresses and card details were stolen. Hillside has told the ICO.',
        'Who else should Hillside tell, and why?',
        ['The pet food suppliers, so they can change their prices', 'Nobody else, because the ICO will handle it all', 'The local newspaper, so it can run a story', 'The pet owners, so they can watch their bank accounts'], 3,
        'Under UK GDPR, people at high risk must be told so they can protect themselves.',
        '💡 Whose data was it?'),
      q('A5 Incident', 'Log: 13:00 a USB stick is plugged into reception. 13:20 card details are sent to an unknown website. 14:00 a staff member restarts the PC "to make it faster".',
        'What did the restart at 14:00 destroy?',
        ['The card details already sent out at 13:20', 'Evidence in memory (RAM), like running programs', 'The USB stick that was plugged in at 13:00', 'The pet owners\' records saved on the hard drive'], 1,
        'RAM is wiped when the power goes, so evidence of what was running is lost.',
        '💡 What is lost when the power goes off?')
    ]
  },
  {
    code: 'L10-ENTRY', lesson: 'L10', stage: 'Entry', short: 'L10 Entry', web: true,
    title: "Unit 11 · L10 · ENTRY — Exam Activity Stations 3",
    intro: "10 minutes. New scenario: Parkway Gym. Read every word of the scenario line first. Your first attempt is the one that counts.",
    questions: [
      q("A1 Risk", "Parkway Gym: the CCTV is recorded to a locked server room. The front-desk PC has the password \"gym2024\" on a sticky note. The card machines belong to the bank.",
        "Which detail is a real risk?",
        ["The CCTV recorded to a locked room", "The bank-owned card machines", "The password on a sticky note", "The locked server room door"], 2,
        "A visible password lets anyone at the desk log in. The other three are already protected.",
        "💡 Three of these are already safe."),
      q("A1 Risk", "A gym member phones reception, says they are \"from IT\" and asks for the front-desk password to \"fix the booking system\".",
        "What type of attack is this?",
        ["Social engineering by phone (vishing)", "A brute-force attack on the password", "A DDoS attack on the gym website", "A zero-day attack on the PC"], 0,
        "Tricking a person into giving access, by phone, is social engineering (vishing).",
        "💡 Who is being attacked: the computer or the person?"),
      q("A2 Plan", "Parkway's help desk resets passwords for anyone who knows a member's name and date of birth.",
        "Which protection matches this threat best?",
        ["Buy a stronger firewall for the gym network", "Install antivirus on every gym computer", "Back up the booking system every night", "Call back on the number already on record"], 3,
        "The weak point is the help desk believing callers. Calling back on a known number checks they are real.",
        "💡 Fix the help desk, not the computers."),
      q("A2 Plan", "Measure: give each receptionist their own login instead of one shared login.",
        "Which justification gets the most marks?",
        ["Separate logins are best practice everywhere.", "Each login shows who did what if records are changed.", "It is free and takes about 10 minutes to set up.", "Microsoft recommends separate logins for staff."], 1,
        "Top band links the measure to what it achieves in this scenario: accountability.",
        "💡 Which one says what it actually does?"),
      q("A3 Report", "The gym owner is not technical and must approve spending.",
        "Which sentence suits the management report best?",
        ["Deploy MFA via TOTP across all endpoints.", "A code on your phone stops thieves using a stolen password.", "MFA is an authentication control used by most firms.", "Authentication factors include knowledge and possession."], 1,
        "Plain English that says what the measure does for the business.",
        "💡 Which one would the owner understand?"),
      q("A4 Forensics", "A PC is being controlled by an attacker right now.",
        "What should you do first?",
        ["Pull the power plug out straight away", "Run a full antivirus scan on the PC", "Log in and look at which files were taken", "Unplug the network cable, leave the PC on"], 3,
        "Cutting the network stops the attacker. Keeping power on keeps evidence in RAM.",
        "💡 Stop the attacker without losing evidence."),
      q("A4 Forensics", "The investigator makes a copy of the hard drive.",
        "Why does she work on the copy and not the original?",
        ["Using the original changes the evidence", "The copy is quicker to search through", "The original might contain a virus", "The police only accept copies of drives"], 0,
        "Looking at the original changes it. The untouched original + hash proves nothing was altered.",
        "💡 Evidence must stay unchanged."),
      q("A5 Incident", "Log: 08:50 staff member enters password on a fake login page. 09:30 kettle breaks. 10:15 member records copied out.",
        "Which entry should the report leave out?",
        ["08:50 the fake login page", "10:15 the copied records", "09:30 the kettle", "None — every entry matters"], 2,
        "Top reports only use evidence linked to the attack.",
        "💡 Which one has nothing to do with computers?")
    ]
  },
  {
    code: 'L10-EXIT', lesson: 'L10', stage: 'Exit', short: 'L10 Exit', web: true,
    title: "Unit 11 · L10 · EXIT — Exam Activity Stations 3",
    intro: "10 minutes. New scenario: Willow Café. Same skills as today. Use what your group did on Miro.",
    objectives: [
      'T1: I can pick out the details that matter and ignore the ones that don\'t',
      'T2: I can explain my point with a full chain of reasoning',
      'T3: I can make a judgement (rank, choose or recommend) and say why',
      'T4: I can say which band an answer is in, and why'
    ],
    questions: [
      q("A1 Risk", "Willow Café: the till is in view of customers. The Wi-Fi password for staff is the same as for customers. Card payments use the bank's machine.",
        "Which threat is the most likely?",
        ["The bank's card machine being hacked", "Customers joining the staff network", "A fire damaging the till", "Staff forgetting their own passwords"], 1,
        "Same Wi-Fi password = customers can join the staff network. The bank machine is outside the café's network.",
        "💡 Which detail gives outsiders a way in?"),
      q("A1 Risk", "A risk is very likely and would close the café for a week.",
        "In the risk matrix this risk is…",
        ["Low", "Medium", "High", "Extreme"], 3,
        "Very likely × Major impact = Extreme.",
        "💡 Very likely and major."),
      q("A2 Plan", "Willow Café has £100. The threat: staff click links in fake supplier emails.",
        "Which plan fits the threat AND the budget?",
        ["A free 10-minute talk on spotting fake emails", "A new £2,000 server for the café", "CCTV over the till and the back door", "Replacing every staff phone"], 0,
        "It matches the threat and fits £100.",
        "💡 Threat + money."),
      q("A2 Plan", "Measure: turn on two-factor login for the café's email.",
        "Which sentence shows the examiner you thought about the downside?",
        ["It is the strongest login protection there is.", "Two-factor stops every type of attack.", "Staff need their phone each time, which slows them a little.", "Banks use two-factor, so cafés should too."], 2,
        "Top-band plans admit the cost, time or downside.",
        "💡 Which one admits a problem?"),
      q("A3 Report", "The owner can afford ONE: phishing training (£60) or a new firewall (£600). Staff clicked 2 fake emails this year. No outside attack has been seen.",
        "Which recommendation is best justified?",
        ["The firewall, because firewalls are always important.", "Both, by borrowing the money from the bank.", "Neither, because the café is too small to attack.", "Training: staff already clicked 2 fake emails, and it's cheaper."], 3,
        "Picks ONE, uses evidence from the scenario, and compares cost.",
        "💡 Use the scenario's evidence."),
      q("A4 Forensics", "The manager says: \"Just wipe the infected laptop so we can open.\"",
        "What should the investigator say?",
        ["Copy and hash the drive first, then wipe it", "Fine, as long as the time is written down", "Restart it twice, then wipe it", "Wipe it, then call the police later"], 0,
        "A hashed copy keeps the evidence and lets the café carry on.",
        "💡 Keep the evidence AND open."),
      q("A5 Incident", "Customer emails and card details were stolen on Friday. The café found out on Saturday at 10:00.",
        "By when must the café report to the ICO?",
        ["Friday at 10:00", "Monday at 10:00", "Tuesday at 10:00", "Within 30 days"], 2,
        "72 hours from finding out: Saturday 10:00 + 72 h = Tuesday 10:00.",
        "💡 Count 72 hours from when they found out."),
      q("A5 Incident", "Log: 09:00 someone pretending to be the owner calls the bank and changes the café's phone number. 09:20 a new card is ordered.",
        "What is the root cause?",
        ["The new card ordered at 09:20", "The bank believing the caller at 09:00", "The café not checking its post", "The card machine being old"], 1,
        "Root cause = the first thing that went wrong: the bank was tricked.",
        "💡 What happened first?")
    ]
  },
  {
    code: 'L11-ENTRY', lesson: 'L11', stage: 'Entry', short: 'L11 Entry', web: true,
    title: "Unit 11 · L11 · ENTRY — Exam Activity Stations 4",
    intro: "10 minutes. New scenario: Riverside Bakery. Some details don't matter. Your first attempt is the one that counts.",
    questions: [
      q("A1 Risk", "Riverside Bakery: the website is run by a big hosting company. The till PC is logged in all day where customers queue. Card payments use the bank's machine.",
        "Which detail is a real risk for the bakery?",
        ["The hosting company's website", "The bank's card machine", "The till PC logged in all day", "The customers in the queue"], 2,
        "An unlocked PC in a public area can be used by anyone. The others are run by other companies.",
        "💡 What does the bakery itself control?"),
      q("A1 Risk", "A risk is unlikely but would close the bakery for a month.",
        "In the risk matrix, which is closest?",
        ["Low", "Medium", "High", "Extreme"], 2,
        "Unlikely × Major = High.",
        "💡 Unlikely but major."),
      q("A2 Plan", "Bakery staff get texts: \"Your parcel is held — scan the QR code\".",
        "Which protection matches this threat best?",
        ["A new firewall for the shop", "Encrypting the till PC hard drive", "A new router for the shop Wi-Fi", "Show staff what fake QR texts look like"], 3,
        "The threat is people being tricked by texts, so the fix is awareness.",
        "💡 Who is being tricked?"),
      q("A2 Plan", "The bakery has £150. Two fixes would cost £120 and £90.",
        "What should a top-band plan do?",
        ["Buy both and borrow the extra money", "Choose one and say why the other waits", "Choose the cheaper one with no reason", "Spend nothing until there is an attack"], 1,
        "Top plans make a justified choice within the budget.",
        "💡 Justify the trade-off."),
      q("A3 Report", "The bakery stores customers' allergy information for cake orders.",
        "Why must this data be protected extra carefully?",
        ["It is needed for VAT returns", "It is special category health data", "It belongs to the bank", "It is protected by copyright law"], 1,
        "Health information (like allergies) is special category data under UK GDPR.",
        "💡 What kind of information is an allergy?"),
      q("A4 Forensics", "A manager logs in to a suspect's laptop \"just to look\".",
        "What is the problem?",
        ["The battery may run down", "The laptop may need updating", "It breaks the Copyright Act", "Logging in changes the evidence"], 3,
        "Logging in changes files, dates and logs, so evidence can be challenged.",
        "💡 Evidence must stay unchanged."),
      q("A4 Forensics", "The investigator records who handled the USB stick, when, and what they did.",
        "This record is called the…",
        ["chain of custody", "risk register", "incident log", "backup plan"], 0,
        "Chain of custody shows evidence was handled properly.",
        "💡 A chain of people."),
      q("A5 Incident", "Log: 10:00 fake email opened. 10:01 warning closed. 12:00 printer jam. 22:00 files locked.",
        "What is the root cause?",
        ["The printer jam at 12:00", "The files locked at 22:00", "The fake email opened at 10:00", "The warning closed at 10:01"], 2,
        "The first thing that went wrong is the fake email being opened. 10:01 made it worse.",
        "💡 What happened first?")
    ]
  },
  {
    code: 'L11-EXIT', lesson: 'L11', stage: 'Exit', short: 'L11 Exit', web: true,
    title: "Unit 11 · L11 · EXIT — Exam Activity Stations 4",
    intro: "10 minutes. New scenario: Meadow Dog Grooming. Same skills as today. Use what your group did on Miro.",
    objectives: [
      'T1: I can pick out the details that matter and ignore the ones that don\'t',
      'T2: I can explain my point with a full chain of reasoning',
      'T3: I can make a judgement (rank, choose or recommend) and say why',
      'T4: I can say which band an answer is in, and why'
    ],
    questions: [
      q("A1 Risk", "Meadow Dog Grooming: the booking site is run by a booking company. Staff share one login for the customer list. Payments go through the bank.",
        "Which threat is most within Meadow's control?",
        ["The booking company being hacked", "The shared login being leaked", "The bank's system going down", "A customer's dog biting staff"], 1,
        "Meadow controls its own logins; the others are run by other companies.",
        "💡 What does Meadow run itself?"),
      q("A1 Risk", "Two risks: A is very likely, minor. B is likely, major.",
        "Which should a top answer rank first, and why?",
        ["A, because likely things matter most", "Neither — both are Low", "A, because minor risks are cheaper to fix", "B, because it is High, not Medium"], 3,
        "Likely × Major = High; Very likely × Minor = Medium. Rank by the combined rating.",
        "💡 Combine both."),
      q("A2 Plan", "Meadow has £0. The threat: the customer list link is \"anyone with the link\".",
        "What is the best free fix?",
        ["Change sharing to named staff only", "Buy a firewall later", "Delete the customer list", "Ask customers to change passwords"], 0,
        "Changing sharing is free and stops forwarded links working.",
        "💡 Free and matched to the threat."),
      q("A2 Plan", "Measure: separate logins for each groomer.",
        "Which justification gets the most marks?",
        ["It is best practice.", "Everyone else does it.", "When a groomer leaves, only their access is removed.", "It looks more professional."], 2,
        "It explains HOW it reduces a risk in this scenario.",
        "💡 What does it actually do?"),
      q("A3 Report", "The owner says: \"We're only a dog groomer — who'd attack us?\"",
        "Which reply is best for the report?",
        ["Hackers attack everyone all the time.", "You should buy antivirus.", "Large firms get attacked more, so you're safe.", "Over half of reported ransomware victims are small firms."], 3,
        "It uses evidence, in plain English, to answer the owner's real question.",
        "💡 Use evidence, not fear."),
      q("A4 Forensics", "The suspect says the manager told him to copy the files.",
        "What should the investigator do?",
        ["Check it against the evidence and interview the manager", "Ignore it — he is lying", "Sack both of them", "Stop the investigation"], 0,
        "Investigations stay neutral and evidence-led.",
        "💡 Fair and evidence-based."),
      q("A5 Incident", "After a ransom attack, the owner paid. A month later they were attacked again.",
        "What is the best explanation?",
        ["Paying always stops future attacks", "The second attack was by chance", "Paying marked them as a business that pays", "The ransom was too small"], 2,
        "Criminals target payers again; 2026 reports show repeat attacks are common.",
        "💡 Why would criminals come back?"),
      q("A5 Incident", "Customers get emails from the business's own address asking for card details.",
        "What does this tell you?",
        ["The customers' PCs have viruses", "The attackers control the email account", "The bank has been hacked", "Nothing — it is normal spam"], 1,
        "Emails from your own address mean the account itself is controlled by the attackers.",
        "💡 Whose account sent it?")
    ]
  }
];

// Add the web routines to the main list so dashboards and campus tabs include them.
WEB_ROUTINES.forEach(function (r) {
  if (!ROUTINES.some(function (x) { return x.code === r.code; })) ROUTINES.push(r);
});

function wjson_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function wPublic_(r) {
  if (!r) return null;
  return {
    code: r.code, title: r.title, intro: r.intro, objectives: r.objectives || null,
    questions: r.questions.map(function (x) { return { topic: x.topic, says: x.says, ask: x.ask, options: x.options, hint: x.hint }; })
  };
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    const ss = ss_();
    const lesson = p.lesson || 'L8';
    const en = WEB_ROUTINES.filter(function (r) { return r.lesson === lesson && r.stage === 'Entry'; })[0];
    const ex = WEB_ROUTINES.filter(function (r) { return r.lesson === lesson && r.stage === 'Exit'; })[0];
    if (!en || !ex) return wjson_({ ok: false, error: 'Unknown lesson ' + lesson });
    return wjson_({
      ok: true, campuses: CONFIG.campuses, notListed: WEB_NOT_LISTED, conf: WEB_CONF,
      students: readStudents_(ss), entry: wPublic_(en), exit: wPublic_(ex)
    });
  } catch (err) { return wjson_({ ok: false, error: String(err) }); }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = ss_();
    if (d.action === 'quiz') return wjson_(webQuiz11_(ss, d));
    if (d.action === 'progress') { webProgress11_(ss, d); return wjson_({ ok: true }); }
    return wjson_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return wjson_({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}

function webWho11_(ss, d) {
  const chosen = String(d.name || '').trim();
  const listed = readStudents_(ss).filter(function (s) { return s.name === chosen; })[0];
  const name = listed ? listed.name : String(d.typedName || chosen).trim();
  return { name: name, campus: listed ? listed.campus : (String(d.campus || '') || 'Unknown') };
}

function webQuiz11_(ss, d) {
  const r = WEB_ROUTINES.filter(function (x) { return x.code === d.code; })[0];
  if (!r) return { ok: false, error: 'Unknown quiz' };
  const ans = d.answers || [];
  if (ans.length !== r.questions.length) return { ok: false, error: 'Answer every question' };
  const who = webWho11_(ss, d);
  if (!who.name) return { ok: false, error: 'No name' };
  const marks = r.questions.map(function (qq, i) { return Number(ans[i]) === qq.answer ? 1 : 0; });
  const score = marks.reduce(function (a, b) { return a + b; }, 0);
  const confNum = parseInt(String(d.conf || ''), 10) || '';
  const row = [new Date(), r.code, r.lesson, r.stage, who.name, who.campus, score, marks.length,
    score / marks.length, confNum, ''];
  for (let i = 0; i < 8; i++) row.push(i < marks.length ? marks[i] : '');
  const ticked = (d.objectives || []).map(String);
  row.push(r.objectives ? (r.objectives.map(function (o, i) {
    return ticked.indexOf(o.split(':')[0]) >= 0 ? i + 1 : null;
  }).filter(function (x) { return x; }).join(',') || 'none') : '');
  row.push('web page');
  ss.getSheetByName('Results').appendRow(row);
  // Tabs are redrawn by the 1-minute timer (refreshTimed) once setupRefreshTimer has been run;
  // until then they are redrawn here, as before.
  if (PropertiesService.getScriptProperties().getProperty('timerOn') !== 'yes') refreshAllNow_(ss);
  return {
    ok: true, score: score, total: marks.length,
    feedback: r.questions.map(function (qq, i) {
      return { right: marks[i] === 1, answer: qq.options[qq.answer], why: qq.why };
    })
  };
}

const WEB_PROGRESS_HEADERS = ['Updated', 'Name', 'Campus', 'Lesson', 'Steps done (out of 4)', 'Last step', 'Stuck on', 'Stretch saved', 'Level', 'Entry (out of 8)', 'Exit (out of 8)', 'Role', 'Stretch answer', 'Reflection', 'Group', 'My answer', 'Feedback I gave', 'Challenge answer'];

function webProgress11_(ss, d) {
  let sh = ss.getSheetByName('Web Progress');
  if (!sh) {
    sh = ss.insertSheet('Web Progress');
    sh.setFrozenRows(1);
  }
  sh.getRange(1, 1, 1, WEB_PROGRESS_HEADERS.length).setValues([WEB_PROGRESS_HEADERS]).setFontWeight('bold');
  const who = webWho11_(ss, d);
  const lesson = String(d.lesson || 'L8');
  const row = [new Date(), who.name, who.campus, lesson, d.stepsDone || 0, d.lastStep || '', d.stuck || '',
    d.gold || 0, d.tier || '', d.entry === undefined ? '' : d.entry, d.exit === undefined ? '' : d.exit, d.role || '',
    String(d.stretch || '').slice(0, 2000), String(d.reflection || '').slice(0, 2000),
    d.group || '', String(d.answer || '').slice(0, 3000), String(d.feedback || '').slice(0, 2000), String(d.challenge || '').slice(0, 2000)];
  const last = sh.getLastRow();
  if (last > 1) {
    const keys = sh.getRange(2, 2, last - 1, 3).getValues();
    for (let i = 0; i < keys.length; i++) {
      if (keys[i][0] === who.name && String(keys[i][2]) === lesson) {
        sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
        refreshByLesson_(ss);
        return;
      }
    }
  }
  sh.appendRow(row);
  refreshByLesson_(ss);
}

/** Run once from the editor to check the web set-up before class. */
function webSelfTest() {
  const ss = ss_();
  Logger.log('Students: ' + readStudents_(ss).length);
  Logger.log('Web quizzes: ' + WEB_ROUTINES.map(function (r) { return r.code + ' (' + r.questions.length + ' questions)'; }).join(', '));
  Logger.log('In ROUTINES: ' + ROUTINES.filter(function (r) { return r.web; }).length);
}

/* One-off clean-up: removes test rows (names starting "ZZ TEST") from Web Progress. */
function deleteTestRows() {
  const ss = ss_();
  let n = 0;
  [['Web Progress', 1], ['Results', 4]].forEach(function (t) {
    const sh = ss.getSheetByName(t[0]);
    const v = sh.getDataRange().getValues();
    for (let i = v.length - 1; i >= 1; i--) {
      if (String(v[i][t[1]]).indexOf('ZZ TEST') === 0) { sh.deleteRow(i + 1); n++; }
    }
  });
  Logger.log('Deleted ' + n + ' test row(s)');
  refreshAllNow_(ss);
}

/* ================= BY-LESSON VIEWS (added 7 Dec 2026) =================
 * "Quiz results by lesson" is rebuilt automatically. "Lesson progress (pick a lesson)" is a live formula view.
 * Newest lesson at the top, a coloured divider bar per lesson + campus, then students A–Z.
 * The original Web Progress and Results tabs are never changed by this. */
const BYL_TZ = 'Europe/London';
function refreshByLesson_(ss, force) {
  try {
    const cache = CacheService.getScriptCache();
    if (!force && cache.get('byl')) return;
    cache.put('byl', '1', 20);
    buildResultsByLesson_(ss);  // lesson progress is now a live pick-a-lesson view (formula)
  } catch (err) { Logger.log(err); }
}
function bylSheet_(ss, name, index) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name, index);
  sh.clear(); sh.clearFormats();
  return sh;
}
function bylWrite_(sh, head, groups, widths) {
  const out = [head], dividers = [];
  groups.forEach(function (g) {
    const bar = new Array(head.length).fill('');
    bar[0] = '▬▬  ' + g.label + '  ▬▬';
    dividers.push(out.length + 1); out.push(bar);
    g.rows.forEach(function (r) { out.push(r); });
  });
  sh.getRange(1, 1, out.length, head.length).setValues(out);
  sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#dce6f2');
  sh.setFrozenRows(1);
  dividers.forEach(function (rn) {
    sh.getRange(rn, 1, 1, head.length).setBackground('#1f3a5f').setFontColor('#ffffff').setFontWeight('bold');
  });
  (widths || []).forEach(function (w, i) { if (w) sh.setColumnWidth(i + 1, w); });
  sh.getRange(2, 1, Math.max(1, out.length - 1), head.length).setWrap(true).setVerticalAlignment('top');
  dividers.forEach(function (rn) { sh.getRange(rn, 1, 1, head.length).setWrap(false); });
}
function bylGroups_(rows, keyFn, labelFn, sortFn) {
  const map = {};
  rows.forEach(function (r) { const k = keyFn(r); (map[k] = map[k] || []).push(r); });
  return Object.keys(map).map(function (k) {
    const rs = map[k];
    const latest = rs.reduce(function (m, r) { const t = new Date(r[0]).getTime() || 0; return t > m ? t : m; }, 0);
    rs.sort(sortFn);
    return { latest: latest, rows: rs, label: labelFn(k, rs, latest) };
  }).sort(function (a, b) { return b.latest - a.latest; });
}
function buildProgressByLesson_(ss) {
  const src = ss.getSheetByName('Web Progress'); if (!src) return;
  const v = src.getDataRange().getValues();
  const n = WEB_PROGRESS_HEADERS.length;
  const rows = v.slice(1).filter(function (r) { return r[1]; }).map(function (r) {
    const x = r.slice(0, n); while (x.length < n) x.push(''); return x; });
  const groups = bylGroups_(rows,
    function (r) { return r[3] + '|' + r[2] + '|' + Utilities.formatDate(new Date(r[0]), BYL_TZ, 'yyyy-MM-dd'); },
    function (k, rs, latest) { const p = k.split('|'); return p[0] + ' · ' + p[1] + ' · ' + Utilities.formatDate(new Date(latest), BYL_TZ, 'EEE d MMM') + ' · ' + rs.length + ' students'; },
    function (a, b) { return String(a[1]).localeCompare(String(b[1])); });
  bylWrite_(bylSheet_(ss, 'Progress by Lesson', 0), WEB_PROGRESS_HEADERS, groups,
    [130, 170, 80, 60, 90, 70, 80, 80, 70, 80, 80, 120, 260, 260, 60, 320, 260, 260]);
}
function buildResultsByLesson_(ss) {
  const src = ss.getSheetByName('Results'); if (!src) return;
  const v = src.getDataRange().getValues();
  const rows = v.slice(1).filter(function (r) { return r[1] && r[4]; }).map(function (r) {
    return [r[0], r[4], r[5], r[1], r[6], r[7], typeof r[8] === 'number' ? Math.round(r[8] * 100) + '%' : r[8], r[9]]; });
  const groups = bylGroups_(rows,
    function (r) { return r[3] + '|' + r[2] + '|' + Utilities.formatDate(new Date(r[0]), BYL_TZ, 'yyyy-MM-dd'); },
    function (k, rs, latest) { const p = k.split('|'); return p[0] + ' · ' + p[1] + ' · ' + Utilities.formatDate(new Date(latest), BYL_TZ, 'EEE d MMM') + ' · ' + rs.length + ' responses'; },
    function (a, b) { return String(a[1]).localeCompare(String(b[1])); });
  const sh = bylSheet_(ss, 'Quiz results by lesson', 2);
  bylWrite_(sh, ['Submitted', 'Student', 'Campus', 'Quiz', 'Score', 'Out of', '%', 'How sure (1–5)'], groups,
    [130, 170, 80, 100, 60, 60, 60, 110]);
  // colours: header bar, and % cells green / amber / red
  const n = sh.getLastRow();
  sh.getRange(1, 1, 1, 8).setBackground('#1e3a8a').setFontColor('#ffffff');
  const vals = sh.getRange(1, 1, n, 7).getValues();
  const bgs = vals.map(function (r, i) {
    if (i === 0) return ['#1e3a8a'];
    if (String(r[0]).indexOf('▬▬') === 0) return ['#1f3a5f'];
    const p = typeof r[6] === 'number' ? r[6] * 100 : parseInt(r[6], 10);
    return [isNaN(p) ? null : p < 60 ? '#f4c7c3' : p < 80 ? '#fce8b2' : '#b7e1cd'];
  });
  sh.getRange(1, 7, n, 1).setBackgrounds(bgs).setHorizontalAlignment('center');
  sh.setTabColor('#3b82f6'); sh.setHiddenGridlines(true);
}

/** Run ONCE from the editor (7 Dec 2026): removes the 3 stray rows from 4 Dec (old page opened by
 *  mistake), adds a filter to Web Progress, updates its headers and builds the two by-lesson tabs. */
function tidyOnce() {
  const ss = ss_();
  const sh = ss.getSheetByName('Web Progress');
  const v = sh.getDataRange().getValues();
  const stray = ['Nishchal Neupane', 'Habib Ahmed', 'Lucky Kumar'];
  let n = 0;
  for (let i = v.length - 1; i >= 1; i--) {
    const d = new Date(v[i][0]);
    if (String(v[i][3]) === 'L8' && stray.indexOf(v[i][1]) >= 0 &&
        Utilities.formatDate(d, BYL_TZ, 'yyyy-MM-dd') === '2026-12-04') { sh.deleteRow(i + 1); n++; }
  }
  sh.getRange(1, 1, 1, WEB_PROGRESS_HEADERS.length).setValues([WEB_PROGRESS_HEADERS]).setFontWeight('bold');
  if (sh.getFilter()) sh.getFilter().remove();
  sh.getRange(1, 1, sh.getLastRow(), WEB_PROGRESS_HEADERS.length).createFilter();
  refreshByLesson_(ss, true);
  Logger.log('Removed ' + n + ' stray rows; filter added; by-lesson tabs built.');
}


/* ---- Redraw the summary tabs once a minute instead of on every submission (7 Dec 2026).
 * Keeps quiz submissions fast when the whole class submits at once.
 * Run  setupRefreshTimer  ONCE from the editor. ---- */
function refreshAllNow_(ss) {
  refreshByLesson_(ss, true);
  try { refreshDashboard(); } catch (err) { Logger.log(err); }
  try { if (typeof refreshCampusTabs === 'function') refreshCampusTabs(); } catch (err) { Logger.log(err); }
  PropertiesService.getScriptProperties().setProperty('lastRefreshRows', String(ss.getSheetByName('Results').getLastRow()));
}
function refreshTimed() {
  const ss = ss_();
  const n = String(ss.getSheetByName('Results').getLastRow());
  if (n !== PropertiesService.getScriptProperties().getProperty('lastRefreshRows')) refreshAllNow_(ss);
}
function setupRefreshTimer() {
  const has = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'refreshTimed'; });
  if (!has) ScriptApp.newTrigger('refreshTimed').timeBased().everyMinutes(1).create();
  PropertiesService.getScriptProperties().setProperty('timerOn', 'yes');
  refreshAllNow_(ss_());
}
