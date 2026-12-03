/* Incident Room – Case 2: Wrenfield Opticians. Original scenario at Pearson Unit 11 Part B difficulty. Not Pearson material. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "wro",
  title: "Wrenfield Opticians",
  short: "WRO",
  incident: "20261012-01",
  tagline: "Patients' names and eye conditions turned up on Facebook. The internal report blames the software supplier.",
  intro: ["&gt; WRENFIELD OPTICIANS // 2 BRANCHES · 4,100 PATIENTS", "&gt; FRI 09 OCT 2026 · 03:12 · Recall_List_Oct.xlsx · <span class='red'>DOWNLOADED</span>", "&gt; SUN 11 OCT · LOCAL FACEBOOK GROUP · <span class='red'>PATIENT DATA POSTED</span>"],

  brief: [
    "## Set task brief",
    "Wrenfield Opticians (WRO) is an independent opticians with two branches, in Wrenfield town centre and in the nearby village of Ashcombe. It is owned by Hassan Qureshi, who is also one of the two optometrists.",
    "WRO has about 4,100 patients. Patient records, appointments and recalls are kept in OptiCare, a cloud-based practice management system that staff use through a web browser.",
    "Staff also use DocuVault, a cloud file storage service, to share letters, rotas and spreadsheets between the two branches. Each member of staff has a DocuVault account with a practice email address ending @wrenfieldopticians.co.uk.",
    "WRO employs six permanent staff. In busy periods it also uses agency receptionists, who are booked for a few days or weeks at a time.",
    "## Client brief",
    "You helped Hassan write WRO's data protection policy last year. He has now asked you to review the investigation of a cyber security incident.",
    "On Sunday 11 October 2026 a patient told the practice that a screenshot of a spreadsheet containing patient details had been posted in a local Facebook group. Over the next two days several patients reported receiving emails asking them to pay an 'overdue balance' through a link.",
    "WRO's Practice Manager led an investigation. Hassan is worried that the investigation was not handled properly and wants to know what really happened.",
    "## Evidence items from the security incident at WRO",
    "Evidence items include:",
    "- 1. Practice Manager's report",
    "- 2. Agency receptionist's statement",
    "- 3. DocuVault audit log for Recall_List_Oct.xlsx (extract)",
    "- 4. Systems and data handling details",
    "- 5. Network diagram",
    "- 6. Cyber security document – data protection and incident policy"
  ],

  evidence: [
    {
      n: 1, title: "Practice Manager's report", kind: "text",
      lines: [
        "## Cyber security incident report. Incident number 20261012-01",
        "Friday 16 October 2026, 17:00. Carol Bright, Practice Manager, Wrenfield Opticians.",
        "## Team members",
        "Carol Bright: Practice Manager (Team Leader)",
        "Jade Lomax: Senior Receptionist",
        "Ravi Mehta: PixelPoint IT, our IT support company",
        "## Situation",
        "On Sunday 11 October at 19:20, Mrs Dunmore, a patient, phoned my mobile. She said someone in the 'Wrenfield Community Noticeboard' Facebook group had posted a picture of a list of WRO patients, with names, dates of birth, phone numbers and notes. She was on the list.",
        "I found the post at 19:35. It had been posted at 16:02 by an account called 'Wrenfield Watch' with the message 'Is this how your opticians looks after your data?'. I took three screenshots on my own phone.",
        "When I looked again at 21:10 the post had been removed by the group's administrators.",
        "From the column headings in the screenshot I recognised it as our October recall list, which Jade made on 1 October.",
        "The screenshot showed about 20 rows. I could read the names, dates of birth and phone numbers clearly. The notes column was partly cut off.",
        "On Monday 12 October at 08:30 I asked Jade to delete the spreadsheet from DocuVault straight away, to stop anyone else seeing it. She deleted it at 08:41.",
        "On Monday and Tuesday, seven patients phoned or came in to say they had received an email from 'Wrenfield Opticians' asking them to pay an overdue balance of £45 using a link. We don't charge patients in this way. One patient, Mr Okoro, forwarded his email to me. It came from accounts@wrenfield-opticians.co.",
        "## The investigation",
        "The team met at 14:00 on Tuesday 13 October. Carol Bright, Jade Lomax and Ravi Mehta were present.",
        "On 8 October OptiCare had emailed all its customers to say that it was investigating 'a security incident affecting the appointment reminder service'. We wondered if this was how the data had been taken.",
        "Ravi restored the deleted spreadsheet from the DocuVault recycle bin at 14:30 and exported the file's audit log (see evidence item 3).",
        "Jade explained that she had shared the recall list with Mia Corrigan, an agency receptionist, so that Mia could make recall calls from home during the week of 5 October, when we were short of staff (see evidence item 2).",
        "I phoned Mia on Tuesday at 15:30. She said she had not shown the spreadsheet to anyone.",
        "I told Hassan about the incident by text message on Wednesday 14 October at 08:10, after the team meeting, because he was on a training course on Monday and Tuesday.",
        "OptiCare replied to our question on Thursday 15 October. Their email said their investigation was still going on and that 'report exports and downloaded files are not affected'.",
        "Ravi checked both reception PCs on Wednesday 14 October with the antivirus software. No malware was found. He also checked Jade's DocuVault account sign-in history, which showed only sign-ins from the Wrenfield branch.",
        "## Remedial action",
        "- All DocuVault passwords for WRO staff were changed.",
        "- Ravi turned off 'Anyone with the link' sharing for the Reception folder.",
        "- Patients who phoned us were told not to click the link in the email.",
        "- I told the agency that we do not want Mia to work for us again.",
        "## Conclusions",
        "We think the most likely cause is the OptiCare security incident, as it happened at the same time and affected patient data. We have asked OptiCare for more information. As the breach was probably OptiCare's, we have not reported it to the ICO. OptiCare will do this if needed."
      ]
    },
    {
      n: 2, title: "Agency receptionist's statement", kind: "text",
      lines: [
        "## Statement by Mia Corrigan, agency receptionist",
        "Written on Wednesday 14 October 2026 at the request of Carol Bright, and sent by email at 10:15.",
        "I worked for Wrenfield Opticians from Monday 5 to Friday 9 October through Brightstaff Agency. I had worked at the Ashcombe branch twice before.",
        "On Friday 2 October Jade phoned me and asked if I could do recall calls from home on the Monday and Tuesday, because there was no free desk at either branch. I said yes.",
        "Jade sent a link to the recall spreadsheet to my personal email (mia.corrigan.home@gmail.com) at 11:05 on 2 October. I don't have a practice email address. I opened it on my own laptop at home. It opened in my web browser without asking me to log in.",
        "I made calls on Monday and Tuesday and typed 'Called' or 'No answer' in the last column. I didn't download or print the spreadsheet. I didn't send the link to anyone.",
        "The laptop is a family laptop. My partner and my 15-year-old son also use it, but they have their own logins and don't use my Gmail. I kept the spreadsheet open in a browser tab on Monday and Tuesday while I worked and closed it when I finished each day.",
        "From Wednesday 7 to Friday 9 October I worked at the Ashcombe branch reception, using the reception PC and the practice's own systems. I didn't open the recall list there.",
        "On Thursday 8 October at about 21:30 I got an email that looked like it came from DocuVault saying 'Jade Lomax has shared a document with you: Rota_Nov.pdf'. I clicked the button and a DocuVault login page opened. I typed my Gmail address and Gmail password because I thought that was what it wanted. It then said 'file not found'. I thought the rota just hadn't been finished yet.",
        "On Friday 9 October at 07:10 I saw an email from Google saying there had been a new sign-in to my account from a Windows device in the Netherlands. I don't use Windows. I was rushing to get to work, so I deleted it and didn't think about it again until Carol phoned me.",
        "When I checked my Gmail on 13 October after Carol's call, I found that all my sent emails from 9 October had been deleted. There was also a rule I hadn't set up, which moves any email containing the word 'Wrenfield' to the bin.",
        "I have now changed my Gmail password and turned on two-step verification.",
        "I am very sorry for any part I played in this. I was trying to help the practice."
      ]
    },
    {
      n: 3, title: "DocuVault audit log for Recall_List_Oct.xlsx (extract)", kind: "table",
      lines: [
        "## DocuVault audit log – file: /Reception/Recall_List_Oct.xlsx",
        "Exported by Ravi Mehta (PixelPoint IT) on Tuesday 13 October 2026 at 14:35, using WRO's DocuVault admin account. DocuVault keeps audit logs for 30 days. Times are UK local time (BST).",
        "> 'Anonymous (link)' means the file was opened using a sharing link, without signing in. DocuVault records the IP address and an approximate country for every action.",
        "| Date | Time | User | Action | Detail | IP address (country) |",
        "| 01/10 | 16:44 | jade.lomax | Upload | Recall_List_Oct.xlsx, 212 rows | 81.2.69.160 (UK) |",
        "| 01/10 | 16:52 | jade.lomax | Edit | Column added: 'Recall notes' | 81.2.69.160 (UK) |",
        "| 02/10 | 11:04 | jade.lomax | Sharing changed | Anyone with the link can edit. Expiry: none | 81.2.69.160 (UK) |",
        "| 02/10 | 11:05 | jade.lomax | Link sent by email | mia.corrigan.home@gmail.com | 81.2.69.160 (UK) |",
        "| 02/10 | 18:21 | Anonymous (link) | View | – | 92.40.177.12 (UK) |",
        "| 03/10 | 09:12 | carol.bright | View | – | 81.2.69.160 (UK) |",
        "| 03/10 | 14:55 | jade.lomax | Edit | 4 cells changed in column J | 81.2.69.160 (UK) |",
        "| 04/10 | 20:37 | Anonymous (link) | View | – | 92.40.177.12 (UK) |",
        "| 05/10 | 09:02 | Anonymous (link) | Edit | 41 cells changed in column K | 92.40.177.12 (UK) |",
        "| 05/10 | 12:47 | carol.bright | View | – | 81.2.69.160 (UK) |",
        "| 06/10 | 09:15 | Anonymous (link) | Edit | 56 cells changed in column K | 92.40.177.12 (UK) |",
        "| 06/10 | 15:30 | jade.lomax | View | – | 81.2.69.161 (UK) |",
        "| 06/10 | 16:58 | Anonymous (link) | View | – | 92.40.177.12 (UK) |",
        "| 07/10 | 10:02 | jade.lomax | Edit | 3 cells changed in column K | 81.2.69.160 (UK) |",
        "| 09/10 | 03:12 | Anonymous (link) | Download | Recall_List_Oct.xlsx | 45.137.21.9 (Netherlands) |",
        "| 09/10 | 03:14 | Anonymous (link) | View | – | 45.137.21.9 (Netherlands) |",
        "| 09/10 | 03:15 | DocuVault | Alert sent | 'Your file was downloaded' email to jade.lomax | – |",
        "| 09/10 | 11:26 | jade.lomax | View | – | 81.2.69.160 (UK) |",
        "| 10/10 | 09:40 | carol.bright | View | – | 81.2.69.161 (UK) |",
        "| 11/10 | 16:40 | Anonymous (link) | View | – | 45.137.21.9 (Netherlands) |",
        "| 12/10 | 08:41 | jade.lomax | Delete | Moved to recycle bin | 81.2.69.160 (UK) |",
        "| 13/10 | 14:30 | wro.admin | Restore | Restored from recycle bin | 81.2.69.160 (UK) |",
        "| 13/10 | 14:33 | wro.admin | Sharing changed | Link sharing turned off | 81.2.69.160 (UK) |"
      ]
    },
    {
      n: 4, title: "Systems and data handling details", kind: "text",
      lines: [
        "## OptiCare (practice management system)",
        "OptiCare holds full patient records: contact details, dates of birth, prescriptions, clinical notes and test results. Staff log in with their practice email and a password. OptiCare does not offer multi-factor authentication on WRO's current plan.",
        "Each month a receptionist runs the 'Recall due' report and exports it to a spreadsheet. The export contains these columns: Patient ID, Title, First name, Surname, Date of birth, Phone, Email, Last test date, Branch and Optometrist.",
        "Any receptionist can run and export the report. OptiCare records who ran each export, but WRO has never looked at this record. Exports are not approved in advance.",
        "OptiCare's security notice of 8 October said: 'An unauthorised party may have accessed the names and mobile numbers of patients who receive SMS appointment reminders. No email addresses, dates of birth or clinical information were involved.'",
        "## The October recall list",
        "Jade added two columns to the October export: 'Recall notes' (column J), where she typed reminders such as 'diabetic – annual retinal check' or 'glaucoma referral follow-up', and 'Outcome' (column K) for the calls.",
        "The screenshot in the Facebook post (Carol's photo, see evidence item 1) shows the column headings Patient ID to Outcome, including 'Recall notes', and 'Called' or 'No answer' in column K for the rows that can be seen.",
        "## DocuVault (cloud file storage)",
        "WRO's DocuVault account has two folders: Reception and Clinical. Staff sign in with their practice email address and a password. Two-step verification is available but is not switched on for WRO accounts.",
        "Files can be shared in three ways: with named WRO staff only; with named people outside WRO, who must sign in; or 'Anyone with the link', where anyone who has the link can open the file without signing in.",
        "'Anyone with the link' was allowed for the Reception folder so that rotas could be sent to agency staff. Links do not expire unless an expiry date is set.",
        "When someone downloads a file through a sharing link, DocuVault emails an alert to the file's owner. Deleted files stay in the recycle bin for 14 days, then are removed permanently.",
        "DocuVault can also give a person outside WRO a free 'guest' account, which needs a sign-in and can be set to expire. WRO has never used guest accounts.",
        "## Email",
        "WRO's own email domain is wrenfieldopticians.co.uk. The fake payment emails came from wrenfield-opticians.co, a different domain. PixelPoint IT found that it was registered on 9 October 2026 at 05:51."
      ]
    },
    {
      n: 5, title: "Network diagram", kind: "diagram",
      lines: [
        "## WRO network diagram (Wrenfield branch)",
        "> Drawn by Ravi Mehta, PixelPoint IT, on Wednesday 14 October 2026. The Ashcombe branch has the same layout with one reception PC.",
        "[[DIAGRAM]]",
        "## Notes on the network",
        "The router provides the firewall. No ports are forwarded from the internet.",
        "Reception PCs and the consulting room PC use Windows 11 with automatic updates. Staff log on with individual Windows accounts.",
        "The OCT scanner (a machine that photographs the back of the eye) sends images to OptiCare through the consulting room PC.",
        "The Wi-Fi network WRO-Staff uses WPA3. There is no guest Wi-Fi.",
        "OptiCare and DocuVault are reached over the internet using a web browser. They are not on WRO's network.",
        "Agency staff working from home use their own devices and a web browser. They have no practice account, and WRO has no control over their devices or email accounts.",
        "The Wrenfield branch's public IP addresses are 81.2.69.160 and 81.2.69.161."
      ],
      diagram: {
        w: 900, h: 480,
        nodes: [
          { id: "internet", x: 450, y: 40, label: "Internet", sub: "", shape: "cloud" },
          { id: "router", x: 450, y: 145, label: "Router / firewall", sub: "Public IP 81.2.69.160–161 · No port forwarding", note: "Cloud: OptiCare · DocuVault (via browser)" },
          { id: "switch", x: 450, y: 255, label: "8-port switch", sub: "Reception cupboard" },
          { id: "rec1", x: 95, y: 385, label: "Reception PC 1", sub: "Windows 11" },
          { id: "rec2", x: 272, y: 385, label: "Reception PC 2", sub: "Windows 11" },
          { id: "cons", x: 450, y: 385, label: "Consulting room PC", sub: "Windows 11 · OCT scanner (USB)" },
          { id: "printer", x: 628, y: 385, label: "Network printer", sub: "Reception" },
          { id: "ap", x: 805, y: 385, label: "Wi-Fi AP", sub: "WRO-Staff · WPA3" }
        ],
        links: [["internet", "router"], ["router", "switch"], ["switch", "rec1"], ["switch", "rec2"], ["switch", "cons"], ["switch", "printer"], ["switch", "ap"]]
      }
    },
    {
      n: 6, title: "Cyber security document – data protection and incident policy", kind: "policy",
      lines: [
        "## Wrenfield Opticians – Data protection and security incident policy",
        "Version 2.0. Approved by Hassan Qureshi, November 2025.",
        "## Handling patient data",
        "- Patient data must be kept in OptiCare wherever possible.",
        "- Exports of patient data from OptiCare must be approved by the Practice Manager, kept in the Reception folder in DocuVault, and deleted when no longer needed.",
        "- Clinical information must never be added to exported spreadsheets.",
        "- Patient data must only be shared with people who need it, using named sharing. 'Anyone with the link' must never be used for patient data.",
        "- Patient data must never be sent to personal email accounts.",
        "## Accounts and passwords",
        "- All staff, including agency staff, must use a practice account to access patient data.",
        "- Two-step verification should be switched on for every system that offers it.",
        "- Agency staff must complete WRO's data protection induction before they handle patient data.",
        "## Incident management team",
        "The incident team shall be the Practice Manager (Team Leader), the member of staff who discovered the incident, and PixelPoint IT. Hassan Qureshi, as data controller, must be told about any incident involving patient data.",
        "## Reporting an incident",
        "Any member of staff who suspects a security incident must tell the Practice Manager straight away.",
        "The Practice Manager must tell Hassan Qureshi within 24 hours of any incident that involves patient data.",
        "## Personal data breaches",
        "- The Practice Manager and Hassan Qureshi must decide within 72 hours of becoming aware of a breach whether it must be reported to the Information Commissioner's Office (ICO).",
        "- Patients must be told without undue delay if a breach is likely to cause them a high risk, for example fraud or distress.",
        "- All breaches, whether or not they are reported, must be recorded in the breach log.",
        "## Investigating incidents",
        "- PixelPoint IT will investigate how the incident happened.",
        "- Evidence such as files, logs and emails must be kept until the investigation is complete.",
        "- Passwords that may have been exposed must be changed.",
        "## Review",
        "This policy will be reviewed every year, and after any incident."
      ]
    }
  ],

  rounds: [
    {
      item: 1,
      clues: [
        { q: "Find the line where evidence was destroyed on the Practice Manager's instructions.", a: "I asked Jade to delete the spreadsheet from DocuVault straight away", why: "Deleting it didn't stop the attacker, who already had a downloaded copy. It risked destroying the file and its audit trail. Turning off the link would have stopped access AND kept the evidence." },
        { q: "Find the line showing the only copy of a key piece of evidence was captured informally.", a: "I took three screenshots on my own phone", why: "The post was deleted at 21:10, so Carol's screenshots are the only record. They're on a personal device, with no chain of custody, and might not show the poster's profile details." },
        { q: "Find the line that shows the stolen data was used for a second attack.", a: "It came from accounts@wrenfield-opticians.co", why: "A look-alike domain, used to send phishing emails to patients. The data was taken in order to defraud people, so the risk to patients is high." },
        { q: "Find the line where the team decided not to report the breach to the regulator.", a: "we have not reported it to the ICO", why: "Under UK GDPR the data controller (WRO) must decide within 72 hours of becoming aware of a breach. You can't hand that duty to a supplier, especially when it wasn't the supplier's data that leaked." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 1?",
          options: [
            "A written report by Carol Bright, Practice Manager, finished at 17:00 on Friday 16 October, five days after she found out. It mixes first-hand events (the phone call, the screenshots, the meeting) with second-hand accounts from Jade and Mia.",
            "A first-hand report written by Carol Bright on the evening of Sunday 11 October, straight after she found the Facebook post, so everything in it was recorded while it was happening and nothing is second-hand. Carol also saved the post's web address and the poster's profile, so the source of the leak is fully documented.",
            "A report produced by Ravi Mehta of PixelPoint IT using DocuVault's admin tools, exported with a hash value on Tuesday 13 October, and signed off by Hassan Qureshi as the data controller.",
            "A record taken from the practice's breach log, which Carol filled in at 08:30 on Monday 12 October as the policy requires, before the team meeting took place."],
          a: 0, why: "Who wrote it, when, and what is first-hand vs second-hand. The heading line gives Friday 16 October, 17:00. Nothing suggests a breach log entry was made at all." },
        { field: "reliability", q: "How reliable is evidence item 1?",
          options: [
            "Fully reliable, because Carol is the Practice Manager and leads the incident team, so her report is the official account, and her conclusion about OptiCare should be accepted.",
            "Partly reliable. Her first-hand timings (the call at 19:20, the post at 16:02, deleted by 21:10, the meeting) are likely accurate. But her conclusion isn't supported by her own evidence: the leaked columns include Jade's 'Recall notes', which OptiCare never had.",
            "Unreliable, because Carol is not trained in forensics and made mistakes, so none of the times or events she reports can be used, and the report should be left out of the analysis.",
            "Highly reliable, because the screenshots she took prove the Facebook post existed and show exactly who posted it, so her report is supported by independent technical evidence. Her account also matches OptiCare's notice of 8 October, which gives two independent sources pointing to the same cause."],
          a: 1, why: "Separate what she saw (reliable) from what she concluded (weak). Item 4 says the leaked screenshot shows columns J and K, which only existed in Jade's spreadsheet." },
        { field: "conclusion", q: "Which is the best 'Conclusions' entry for evidence item 1?",
          options: [
            "The report shows the OptiCare incident caused the leak, because both happened in the same week and both involved patient data, so WRO is not responsible and doesn't need to report it. The timing is the strongest evidence, because two separate incidents affecting the same patients in the same week would be too much of a coincidence, so the DocuVault spreadsheet doesn't need to be considered further.",
            "The report shows Mia Corrigan deliberately leaked the spreadsheet, because she had the link and was working from home, which is why the agency was told not to send her again.",
            "The report shows that Jade is to blame for the whole incident, because she created the spreadsheet, and that deleting it on Monday ended the risk to patients.",
            "The report identifies the leaked file as the October recall list, which was shared with an outsider. It shows evidence was handled badly (deletion, phone screenshots) and that the stolen data was used for phishing. But its OptiCare conclusion isn't tested against the file's contents or audit log."],
          a: 3, why: "A strong conclusion says what the item shows AND what it fails to prove. Blaming one person, or the supplier, goes beyond what this item can support." }
      ]
    },
    {
      item: 2,
      clues: [
        { q: "Find the line where Mia's account details were captured by an attacker.", a: "I typed my Gmail address and Gmail password", why: "A credential-harvesting phishing email dressed up as DocuVault. The attacker now had her Gmail, and in it, the email from Jade containing the 'anyone with the link' URL." },
        { q: "Find the line that shows when the attacker first got into Mia's email.", a: "new sign-in to my account from a Windows device in the Netherlands", why: "Google's alert matches the Netherlands IP that downloaded the file at 03:12 on 9 October (item 3). Two independent sources agreeing makes the link much stronger." },
        { q: "Find the line showing the attacker tried to hide their tracks.", a: "a rule I hadn't set up", why: "An inbox rule binning anything mentioning 'Wrenfield', plus deleted sent emails, is classic behaviour after an account takeover. It hides replies and warnings from the victim." },
        { q: "Find the line that proves the file could be opened by ANYONE who had the link.", a: "It opened in my web browser without asking me to log in", why: "No sign-in means whoever holds the link has access. That matches the 'Anyone with the link can edit. Expiry: none' row in item 3." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 2?",
          options: [
            "A witness statement taken from Mia by the police on Tuesday 13 October, after WRO reported the fraud to Action Fraud, and passed to Carol with a crime reference number.",
            "A written statement by Mia Corrigan, the agency receptionist, emailed at 10:15 on Wednesday 14 October at Carol's request, about a week after the events. It's first-hand, but from the person whose account was used, so she has a reason to present herself well.",
            "A transcript of Carol's phone call with Mia at 15:30 on Tuesday 13 October, typed up by Carol from memory afterwards and checked by Ravi against the audit log. Because Ravi checked it against the log, this is a confirmed account of what Mia did, rather than just her own version of events, which makes it more reliable than a normal statement.",
            "An export of Mia's Gmail account, including the phishing email and Google's security alert, taken by Ravi Mehta using forensic software on her laptop."],
          a: 1, why: "Who, when, how, first-hand, and possible bias. No Gmail export or police statement exists. Mia says she deleted Google's alert, so it's her word only." },
        { field: "detail", q: "Which detail from item 2, linked to another item, matters most?",
          options: [
            "Mia typed 'Called' or 'No answer' in the last column on 5 and 6 October. That matches the edits to column K from 92.40.177.12 in item 3, so her home IP is 92.40.177.12. The Netherlands download came from a different place.",
            "Mia worked at the Ashcombe branch twice before, which shows she was trusted by WRO, so she can't have been involved in the incident and her statement can be accepted without checking.",
            "Mia was booked through Brightstaff Agency, so the agency is responsible for any data she handled and should be investigated instead of WRO's own staff and systems.",
            "Mia says she didn't download the spreadsheet, and item 3 shows no downloads at all, which proves that the data must have come from OptiCare rather than from DocuVault. This also explains why the patients' emails mention WRO's name, since OptiCare sends reminders in WRO's name."],
          a: 0, why: "Matching her described actions to the log identifies her IP (92.40.177.12, UK). That makes the 03:12 download from 45.137.21.9 (Netherlands) someone else. Item 3 does show a download, so the last option misreads it." },
        { field: "reliability", q: "How reliable is evidence item 2?",
          options: [
            "Unreliable, because Mia was responsible for the leak, and anyone involved in an incident will lie to protect themselves, so nothing in the statement can be used.",
            "Fully reliable, because she apologised and changed her password, which shows she is telling the truth about everything, including not sharing the link. Her statement also matches what Carol says in item 1 about the phone call on Tuesday, so two people agree on the facts, which makes it reliable even where the audit log doesn't cover it.",
            "Fairly reliable where it can be checked. Her edits, the times and the Netherlands sign-in all match item 3 independently. Her claims that she didn't share the link and about the deleted alert can't be checked, and she has a personal interest.",
            "Highly reliable, because it was written on the same day as the incident, while she still had all the emails in her Gmail account to refer to."],
          a: 2, why: "Reliability goes up when a statement matches independent evidence and down where it can't be checked. It was written on 14 October, not on the same day." }
      ]
    },
    {
      item: 3,
      clues: [
        { q: "Find the row that breaks the policy on sharing patient data.", a: "Anyone with the link can edit. Expiry: none", why: "Policy (item 6): 'Anyone with the link must never be used for patient data'. Edit rights and no expiry make it worse." },
        { q: "Find the row showing the data leaving DocuVault.", a: "| 09/10 | 03:12 | Anonymous (link) | Download |", why: "03:12, from the Netherlands, about 5.5 hours after Mia entered her password into the fake page. This is the moment of theft." },
        { q: "Find the row suggesting the attacker came back after the post was published.", a: "| 11/10 | 16:40 | Anonymous (link) | View |", why: "38 minutes after the 16:02 Facebook post, from the same Netherlands IP. Because the link was never disabled, the attacker still had access two days later." },
        { q: "Find the row that proves patient data was sent to a personal email address.", a: "| 02/10 | 11:05 | jade.lomax | Link sent by email |", why: "Policy: 'Patient data must never be sent to personal email accounts.' Sending the link to a Gmail address put the data's security in the hands of an account WRO doesn't control." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 3?",
          options: [
            "Downloaded by Carol Bright from her own DocuVault account on Sunday evening, as soon as she saw the Facebook post, before anything in the account was changed.",
            "Recovered by Ravi Mehta from the hard drive of Reception PC 1 using forensic imaging, because DocuVault stores a copy of its audit log on each PC that uses it.",
            "Supplied directly by DocuVault's security team to the ICO, with a signed statement confirming that the log is complete and hasn't been altered. Because DocuVault's own staff produced it, WRO didn't need to keep a copy, and it can be relied on for every action, including who was behind the anonymous link.",
            "Exported by Ravi Mehta (PixelPoint IT) at 14:35 on Tuesday 13 October using WRO's DocuVault admin account. That was after the file had been deleted and restored, and five minutes after he changed the sharing. No hash was recorded. Logs are only kept for 30 days."],
          a: 3, why: "Who, when, how and what came before it. The deletion and restore are in the log, so the export didn't hide them, but the 30-day limit means it had to be exported quickly." },
        { field: "reliability", q: "How reliable is evidence item 3?",
          options: [
            "Highly reliable: generated automatically by DocuVault and not editable by WRO staff. Limits: IP addresses and countries show the connection, not the person. 'Anonymous (link)' can't tell different people apart except by IP. It's an extract, not the full log.",
            "Unreliable, because the file was deleted and restored before the log was exported, which will have reset the log and removed all the earlier entries, so the times can't be trusted.",
            "Fully reliable and complete, because DocuVault identifies every person by name, including people who used the sharing link, so it shows exactly who downloaded the file. The anonymous entries are linked to the person's DocuVault account in the background, so the log names whoever was behind each link action, which makes it complete for identifying the attacker.",
            "Unreliable, because the times are in BST rather than GMT, so none of them can be compared with Mia's statement or the Facebook post."],
          a: 0, why: "System logs held by a third party are strong evidence. Name their limits: an IP isn't a person. Everyone in this case uses UK local time, so BST is not a problem." },
        { field: "conclusion", q: "Which conclusion does item 3 best support?",
          options: [
            "Jade downloaded the file at 03:12 on 9 October from abroad and posted it, because she created the file and changed its sharing settings on 2 October.",
            "The file was never downloaded, so the leaked screenshot must have come from OptiCare's reminder service, exactly as Carol concluded in her report.",
            "Someone who wasn't Mia (different IP and country) used the 'anyone with the link' URL to download the file at 03:12 on 9 October, and viewed it again just after the Facebook post. The link stayed open from 2 to 13 October.",
            "The anonymous activity on 5 and 6 October shows that the attacker had the link from the start and was editing patient data for days before the download. That means Mia's statement is untrue, because the anonymous edits on 5 and 6 October would have been made by the attacker, not by her."],
          a: 2, why: "The 5–6 October edits match Mia's described call outcomes from her UK IP. The Netherlands IP only appears from 9 October, after the phishing. Jade's actions all come from WRO's office IPs." }
      ]
    },
    {
      item: 4,
      clues: [
        { q: "Find the line that rules out OptiCare as the source of the leaked data.", a: "No email addresses, dates of birth or clinical information were involved", why: "The leaked screenshot shows dates of birth and Jade's 'Recall notes'. OptiCare's breach involved only names and mobile numbers, so it can't explain what was posted." },
        { q: "Find the line showing clinical information was added where policy forbids it.", a: "glaucoma referral follow-up", why: "Health data is special category data under UK GDPR. Policy item 6 says clinical information must never be added to exported spreadsheets. This raises the risk to patients." },
        { q: "Find the line showing the fake domain was set up after the theft.", a: "registered on 9 October 2026 at 05:51", why: "Under three hours after the 03:12 download. That points to a planned fraud by the same attacker, not an accident." },
        { q: "Find the line showing a protection measure was available but not used.", a: "Two-step verification is available but is not switched on", why: "It wouldn't have stopped an 'anyone with the link' URL, but it would protect staff accounts. It's a cheap improvement for Activity 5." }
      ],
      mcq: [
        { field: "method", q: "Which is the best 'Method of acquiring the evidence' entry for evidence item 4?",
          options: [
            "Technical and procedural details, apparently compiled from OptiCare's documentation and security notice, DocuVault's settings, and PixelPoint IT's domain check. The author and date aren't given, which limits how far we can check it.",
            "A forensic report written by OptiCare's security team after investigating their own breach, which includes a full list of the WRO patients affected. The report was sent to WRO on 15 October with OptiCare's email reply, so it is first-hand from the supplier.",
            "A statement written by Jade Lomax describing how she creates recall lists, taken at the team meeting on 13 October and signed by her.",
            "Data recovered by Ravi Mehta from the network printer's memory, which keeps copies of every document printed at the Wrenfield branch."],
          a: 0, why: "Where the method isn't stated, say so. It affects reliability. There is no OptiCare forensic report or signed statement from Jade in the evidence." },
        { field: "detail", q: "Which detail from item 4 changes the investigation most?",
          options: [
            "OptiCare doesn't offer multi-factor authentication on WRO's plan, which proves that an attacker logged in to OptiCare and exported the recall list from there.",
            "The leaked screenshot contains 'Recall notes' and 'Outcome' columns, which exist only in Jade's DocuVault spreadsheet, and OptiCare's notice says no dates of birth were involved. So the leak came from the spreadsheet, not OptiCare.",
            "WRO has two folders in DocuVault, Reception and Clinical, which shows the practice had already separated clinical data properly and followed its policy.",
            "The fake emails came from a different domain, which shows the attackers were not able to break into WRO's real email system and so no WRO systems were compromised."],
          a: 1, why: "Match the leaked content to its source. Only the spreadsheet had those columns, and that disproves Carol's conclusion. Lack of MFA is a weakness, but there's no sign of an OptiCare login." },
        { field: "conclusion", q: "Which 'Conclusions' entry for item 4 is strongest?",
          options: [
            "Item 4 shows DocuVault is an insecure service and the practice should stop using cloud storage completely, because all cloud services can be hacked.",
            "Item 4 shows the incident was entirely Mia's fault, because she typed her password into a fake page, and WRO's systems and settings were working correctly.",
            "Item 4 shows OptiCare's notice confirms the breach came from them, because their reminder service holds the same patients who received the fake emails. OptiCare's own notice is the most authoritative source, because the supplier knows its own systems better than WRO or PixelPoint IT, so WRO should accept its findings.",
            "Item 4 shows the leaked data came from Jade's spreadsheet, not from OptiCare. Settings that allowed 'anyone with the link', with no expiry, made the leak possible, and the extra clinical notes raised the harm. The fake domain was registered just after the download, which points to planned fraud."],
          a: 3, why: "Link item 4 to items 1 and 3, and keep the systems failure (link settings, policy breaches) in view alongside the human error." }
      ]
    },
    {
      item: 5,
      clues: [
        { q: "Find the line showing the weak point is outside WRO's network altogether.", a: "WRO has no control over their devices or email accounts", why: "The attack never touched WRO's network. It went through a personal Gmail account. Firewalls can't protect data you've sent outside." },
        { q: "Find the line that proves which IP addresses belong to WRO's office.", a: "public IP addresses are 81.2.69.160 and 81.2.69.161", why: "All of Jade's and Carol's actions in item 3 come from these. 92.40.177.12 (Mia) and 45.137.21.9 (Netherlands) do not." },
        { q: "Find the line that helps rule out a direct attack on WRO's network.", a: "No ports are forwarded from the internet", why: "Nothing is exposed to the internet, which makes a direct break-in unlikely. That fits the evidence that the data left through a cloud sharing link." }
      ],
      mcq: [
        { field: "reliability", q: "How reliable is the network diagram as evidence?",
          options: [
            "Unreliable, because it only shows the Wrenfield branch, so nothing can be concluded about the incident, which might have happened at Ashcombe.",
            "Reasonably reliable: drawn by the IT company that supports the network, two days into the investigation. But it's a hand-drawn summary, not a scan, and it can't show the cloud services or home devices where this incident actually happened.",
            "Fully reliable, because it was drawn by an IT professional and shows every device and connection, including the agency staff's home laptops. Because it includes the home devices, it can be used to show exactly where Mia's laptop connected from and which family members could have used it.",
            "Unreliable, because it was drawn after the incident, and network diagrams must be drawn before an incident to count as evidence."],
          a: 1, why: "Say who drew it, when and how, and what it can't show. The diagram itself notes that home devices are outside WRO's control." },
        { field: "conclusion", q: "Which conclusion does item 5 support?",
          options: [
            "WRO's office network is reasonably secure, with no open ports and WPA3. The incident happened through cloud sharing and a personal email account outside the network, so network fixes alone wouldn't have prevented it.",
            "The network was the route used, because the router has no guest Wi-Fi, so the attacker must have connected through the WRO-Staff network.",
            "The OCT scanner was the route used, because it connects to OptiCare through the consulting room PC, which shows how patient data reached the attacker.",
            "The diagram proves that the Ashcombe branch is where the leak happened, because it has only one reception PC and so less security."],
          a: 0, why: "Use the diagram to rule things in AND out. Nothing in it points to the scanner, Wi-Fi or Ashcombe." }
      ]
    }
  ],

  alternatives: [
    { cause: "OptiCare's security incident", verdict: "no",
      for: "It was announced on 8 October, the same week, and it involved WRO patients' names and mobile numbers.",
      against: "OptiCare says no dates of birth or clinical information were involved (item 4). The leaked screenshot shows dates of birth, Jade's 'Recall notes' and the 'Outcome' column, which exist only in the DocuVault spreadsheet." },
    { cause: "Mia Corrigan deliberately leaked the spreadsheet", verdict: "partly",
      for: "She had the link on a personal account, worked for an agency, and is the outsider in the story.",
      against: "Her edits come from a UK IP (92.40.177.12). The download came from the Netherlands, after she entered her password on a fake page, and Google alerted her to a Netherlands sign-in. A deliberate leak can't be fully ruled out, but the evidence fits account takeover much better." },
    { cause: "Jade Lomax (insider)", verdict: "no",
      for: "She created the file, added the clinical notes, and changed the sharing to 'anyone with the link'.",
      against: "All her actions come from WRO's office IPs during working hours. Nothing links her to the Netherlands IP or the fake domain. She breached policy, which is a procedural failure, not theft." },
    { cause: "Phishing of Mia's personal Gmail, then use of the 'anyone with the link' URL", verdict: "yes",
      for: "Fake DocuVault login on 8 Oct at 21:30. A Netherlands sign-in to her Gmail. The 03:12 download on 9 Oct from a Netherlands IP. The attacker came back after the post. Sent emails deleted and a 'Wrenfield' bin rule. Fake domain registered at 05:51.",
      against: "We can't prove the Netherlands IPs in Google's alert and in DocuVault are the same, because Mia deleted the alert. Who 'Wrenfield Watch' is remains unknown." },
    { cause: "A direct hack of WRO's office network", verdict: "no",
      for: "The network holds PCs that access OptiCare and DocuVault.",
      against: "No ports are forwarded, WPA3 Wi-Fi, no guest network (item 5). Every office action in the log is from WRO's own IPs and matches normal work." }
  ],
  overall: {
    q: "Which overall conclusion would reach Band 4 for Activity 4?",
    options: [
      "The most probable cause is OptiCare's security incident, which happened the same week and involved WRO patients. The fake emails prove the attackers had patient contact details. Since OptiCare is the data processor, WRO isn't responsible for reporting the breach, and Mia and Jade can be ruled out because they are staff the practice trusted.",
      "The most probable cause is that the spreadsheet was taken through its 'anyone with the link' URL after Mia's personal Gmail was taken over by phishing. That's shown by the fake login on 8 Oct, the Netherlands sign-in and the 03:12 Netherlands download (items 2, 3), and the inbox rule and deleted emails. OptiCare is ruled out because the leaked columns exist only in Jade's file (item 4). Deliberate leaking by Mia can't be fully excluded, but her edits come from a different, UK, IP. Certainty is limited by the deleted alert and the lost Facebook post.",
      "The most probable cause is that Mia deliberately leaked the spreadsheet to the Facebook group, because she had the link on her personal email and wasn't a permanent member of staff. Her story about a phishing email can't be checked because she deleted the alert, and she had a reason to protect herself. The audit log shows the file was opened anonymously, which is how she would have accessed it.",
      "The most probable cause is a hacker who broke into WRO's network and copied the spreadsheet from a reception PC, then registered a fake domain to send phishing emails. A stronger firewall and new PCs would stop this happening again, and the agency should be asked to check Mia's background."
    ],
    a: 1,
    why: "Band 4: convincing, fully supported, balanced. Name the chain of evidence, rule out the alternatives with specific lines, and state the limits."
  },

  breaches: [
    { did: "Jade shared the recall list using 'Anyone with the link can edit', with no expiry.", rule: "'Anyone with the link' must never be used for patient data.", area: "adherence" },
    { did: "Jade sent the link to Mia's personal Gmail address.", rule: "Patient data must never be sent to personal email accounts.", area: "adherence" },
    { did: "Jade typed notes like 'glaucoma referral follow-up' into the exported spreadsheet.", rule: "Clinical information must never be added to exported spreadsheets.", area: "adherence" },
    { did: "Carol had the spreadsheet deleted on Monday morning, before PixelPoint IT had looked at it.", rule: "Evidence such as files, logs and emails must be kept until the investigation is complete.", area: "adherence" },
    { did: "Carol decided not to consider an ICO report, leaving it to OptiCare.", rule: "must decide within 72 hours of becoming aware of a breach", area: "adherence" },
    { did: "Carol told Hassan by text on Wednesday morning, about 61 hours after she found out.", rule: "The Practice Manager must tell Hassan Qureshi within 24 hours", area: "adherence" },
    { did: "Mia used her personal Gmail to open the recall list. She was never given a practice account.", rule: "All staff, including agency staff, must use a practice account to access patient data.", area: "adherence" }
  ],
  areas: [
    { key: "adherence", name: "Adherence to forensic procedures", q: "Which improvement best addresses how evidence was HANDLED in this incident?",
      options: [
        "Buy a better antivirus product for the reception PCs, so that malware can't steal patient data in future and there is less need to collect evidence.",
        "Make it a rule that when a leak is suspected, staff turn off sharing rather than delete the file. Evidence (files, audit logs, screenshots of posts) should be captured straight away by PixelPoint IT or saved to a practice device, with the date, time and who captured it recorded. Here, that would have kept the file intact and given more than one person's phone photos as proof of the post.",
        "Ask staff to be more careful with spreadsheets, and remind them in the next staff meeting that data protection is important and that they should read the policy.",
        "Make the agency responsible for investigating any future incidents involving their staff, so that WRO doesn't need to collect or keep evidence itself. The agency would then keep the evidence securely and pass it to the ICO, which would remove the risk of WRO staff deleting or mishandling files during an investigation."],
      a: 1, why: "Name the specific procedural failures (deleting, phone screenshots) and what should happen instead, and link it to this incident." },
    { key: "procedure", name: "Forensic procedure and protection measures", q: "Which pair of improvements is strongest for this incident?",
      options: [
        "Install a stronger firewall and add a guest Wi-Fi network, so that patients' devices are kept away from the staff network, and block all access to social media sites.",
        "Stop using DocuVault and OptiCare, and keep all patient records on paper in locked cabinets, so that no patient data can ever be stolen online. Paper records can't be downloaded or shared by link, so this removes the risk of an online leak altogether, and the cost of the systems would be saved.",
        "Switch off 'Anyone with the link' for the whole DocuVault account. Give agency staff a temporary practice account with two-step verification, set to expire when their booking ends, so they never need patient data in personal email. This closes the exact route used.",
        "Make all staff change their passwords every week, and use longer passwords of at least 20 characters, so that no account could be guessed."],
      a: 2, why: "Fix the route actually used: open links plus personal email. The firewall and password changes don't touch it." },
    { key: "documentation", name: "Security documentation", q: "Which documentation change would most help prevent a repeat?",
      options: [
        "Add an agency and temporary staff section (practice accounts only, two-step verification, access removed on the last day), an evidence preservation section (disable, don't delete; who captures evidence and how), and a clear breach decision record with the 72-hour deadline, which can't be passed to a supplier.",
        "Make the policy shorter so that staff are more likely to read it, by removing the sections on personal data breaches and investigating incidents.",
        "Add a section saying that agency staff are not allowed to work from home, and that any member of staff who breaks the policy will be dismissed immediately. Agency staff would then have to work at a branch, where they can be supervised, and the threat of dismissal would make permanent staff follow the policy more carefully.",
        "Change the review period from every year to every three years, so that the policy doesn't keep changing and staff can remember it."],
      a: 0, why: "Name the gaps the incident exposed and say how each new section closes one." }
  ],

  write4: {
    item: 3,
    prompt: "Write the full Activity 4 template entry for evidence item 3 (the DocuVault audit log). Use all four headings.",
    model: [
      "Method of acquiring the evidence: Exported by Ravi Mehta of PixelPoint IT at 14:35 on Tuesday 13 October using WRO's DocuVault admin account. This was after Jade had deleted the file (12 October) and Ravi had restored it and turned off sharing (13 October), all of which appear in the log. No hash value was recorded. DocuVault only keeps logs for 30 days, so this export is the only lasting copy.",
      "Evidence detail: On 2 October at 11:04 Jade changed the sharing to 'Anyone with the link can edit', with no expiry, and at 11:05 sent the link to Mia's Gmail. Anonymous edits to column K on 5 and 6 October come from 92.40.177.12 (UK), which matches Mia's account of typing call outcomes (item 2). On 9 October at 03:12 the file was downloaded through the link from 45.137.21.9 (Netherlands), about 5.5 hours after Mia entered her password on a fake login page and the same night Google reported a Netherlands sign-in to her account (item 2). The same IP viewed the file again at 16:40 on 11 October, 38 minutes after the Facebook post (item 1). WRO's own IPs are 81.2.69.160–161 (item 5).",
      "Evidence reliability: High. It is produced automatically by DocuVault, held by a third party, and staff can't edit it. Limits: an IP and country identify a connection, not a person, so we can't prove who was at 45.137.21.9. It's an extract rather than the full log, and it has no hash.",
      "Conclusions: The data left WRO through the 'anyone with the link' URL, not through OptiCare. The download came from a different IP and country from Mia's normal use, which supports theft by someone who took over her email rather than Mia leaking it herself. The link stayed open for days after the theft because it wasn't disabled until 13 October."
    ],
    checks: [
      "I said WHO exported it, WHEN, HOW, and what had happened to the file before",
      "I said what was NOT done (no hash) and noted the 30-day limit",
      "I quoted specific times, IPs and countries",
      "I matched Mia's IP to her edits and separated it from the Netherlands IP",
      "I linked this item to at least two others (items 1, 2, 5)",
      "I gave reliability strengths AND limits",
      "My conclusion says what the log proves and what it can't"
    ]
  },
  write5: {
    prompt: "Write one Activity 5 section: 'Adherence to forensic procedures'. Give at least three weaknesses, each with an improvement and how it prevents a repeat.",
    model: [
      "Deleting evidence: Carol told Jade to delete the spreadsheet before it had been examined, which breaks the policy rule that evidence must be kept until the investigation is complete. It didn't stop the attacker, who had already downloaded a copy. Improvement: the procedure should say 'disable, don't delete': turn off the link, then leave the file for PixelPoint IT. This keeps the file and its audit trail and still stops further access.",
      "Capturing the post: The only record of the Facebook post is three screenshots on Carol's personal phone, taken before the post was removed. Improvement: when online evidence is found, capture it straight away on a practice device, including the URL, the account name and the time, record who captured it, and ask the group admins to keep a copy before removing the post. This gives evidence that can be relied on if the police or ICO need it.",
      "Breach reporting: Carol decided OptiCare would handle any ICO report. But it was WRO's spreadsheet that leaked, and WRO is the data controller, so WRO had to decide within 72 hours. Improvement: a breach decision record that Hassan must sign within 72 hours, stating the risk to patients. Patients were sent phishing emails, so they should have been told quickly to help prevent fraud.",
      "Policy breaches in handling the data: Clinical notes were added to an export, 'anyone with the link' was used, and the link went to a personal Gmail. All three break the policy. Improvement: export approvals logged by the Practice Manager, and a check before any share that the recipient is a named, signed-in account. This removes the exact chain that let the data out."
    ],
    checks: [
      "Each weakness is specific to THIS incident (names, times, actions)",
      "Each weakness links to the policy, or to a gap in it",
      "Each improvement says exactly what to do",
      "Each improvement explains HOW it prevents a repeat",
      "I covered evidence being destroyed or not captured properly",
      "I covered the legal duty (UK GDPR, ICO, 72 hours)",
      "I used correct technical terms throughout"
    ]
  }
});
