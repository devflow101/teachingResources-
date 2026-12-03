/* Incident Room – Case 5: Kelvedon Bespoke Kitchens. Original scenario at Pearson Unit 11 Part B difficulty. Not Pearson material. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "kbk",
  title: "Kelvedon Bespoke Kitchens",
  short: "KBK",
  incident: "20261014-01",
  tagline: "A rival is quoting KBK's clients for KBK's own designs. The designer who left says he took nothing.",
  intro: ["&gt; KELVEDON BESPOKE KITCHENS // DESIGN STUDIO · 14 STAFF", "&gt; FRI 09 OCT 2026 · 21:16 · VPN · ACCOUNT 'm.webb' · <span class='red'>CONNECTED</span>", "&gt; ACCOUNT HOLDER LEFT THE COMPANY: <span class='red'>30 SEPT 2026</span>"],

  brief: [
    "## Set task brief",
    "Kelvedon Bespoke Kitchens (KBK) designs, makes and fits made-to-measure kitchens. It has a design studio and showroom in the town of Kelvedon Cross, and a workshop on a nearby industrial estate. It is owned by Ruth Adeyemi and employs 14 people, including four kitchen designers.",
    "Designers create 3D kitchen designs and quotes for clients. Each design takes between 10 and 30 hours of work. Designs, quotes and client details are stored on DesignHub, a network storage device (NAS) in the studio. Designers can also work from home by connecting to the studio through a VPN.",
    "Email is provided by a cloud email service. Each member of staff has an address ending @kelvedonkitchens.co.uk. IT support is provided by Clearview IT.",
    "## Client brief",
    "You advised Ruth on cyber security when KBK moved to DesignHub last year. She has asked you to review the investigation of a cyber security incident.",
    "On Wednesday 14 October 2026 a client told KBK that a rival company, Haven Kitchens, had contacted her and offered a lower price for a kitchen that looked exactly like the design KBK had prepared for her. Two more clients reported the same thing that week.",
    "Marcus Webb, a senior designer, left KBK on 30 September 2026 to work for Haven Kitchens. KBK's Studio Manager led an investigation. Ruth wants to know what really happened, whether it was handled properly, and what KBK must change.",
    "## Evidence items from the security incident at KBK",
    "Evidence items include:",
    "- 1. Studio Manager's report",
    "- 2. Junior designer's statement",
    "- 3. DesignHub, USB and email logs (extract)",
    "- 4. Accounts, VPN and leaver details",
    "- 5. Network diagram",
    "- 6. Cyber security document – information security and incident policy"
  ],

  evidence: [
    {
      n: 1, title: "Studio Manager's report", kind: "text",
      lines: [
        "## Cyber security incident report. Incident number 20261014-01",
        "Tuesday 20 October 2026, 12:00. Paul Garner, Studio Manager, Kelvedon Bespoke Kitchens.",
        "## Team members",
        "Paul Garner: Studio Manager (Team Leader)",
        "Ruth Adeyemi: Owner",
        "Nadia Sharif: Clearview IT (from 16 October)",
        "## Situation",
        "On Wednesday 14 October at 11:20 Mrs Langley, a client, phoned me. She said she had been phoned on 12 October by someone from Haven Kitchens. They offered to build 'the same kitchen' for £3,000 less, and later emailed her a drawing that she said was 'our design with their logo on'.",
        "Mrs Langley had come into the showroom on 2 October and had only ever dealt with KBK. Asha Patel designed her kitchen in the first week of October. Mrs Langley said she had not shown the design to anyone except her husband.",
        "On Thursday 15 and Friday 16 October two more clients, Mr and Mrs Okafor and Dr Brennan, told us that Haven Kitchens had contacted them with very similar offers. Both are clients whose designs Marcus Webb had worked on before he left.",
        "Marcus left KBK on Wednesday 30 September to join Haven Kitchens. He gave a month's notice on 2 September. He has a clause in his contract that says he must not use KBK's designs or contact KBK's clients for 12 months.",
        "During his notice period Marcus worked normally and handed over his current clients to Asha and to Jon Fry, another designer. On his last day he had leaving drinks with the team in the showroom.",
        "Haven Kitchens' drawing of the Langley kitchen, which Mrs Langley forwarded to me, has the same unit sizes, the same island position and the same unusual corner larder as Asha's design. Two of the measurements are written exactly as Asha writes them.",
        "## The investigation",
        "At 14:00 on 14 October I phoned Marcus on his mobile and asked him whether he had taken any designs. He said he hadn't and that Haven must have 'come up with similar ideas'. He ended the call.",
        "At 15:30 I logged in to Marcus's KBK email account, using the password from the IT folder in my desk drawer, to see if he had sent designs to himself. I found an email rule called 'quotes' that forwarded emails to a Gmail address. I deleted the rule. I printed six of the forwarded emails.",
        "On Friday 16 October I asked Clearview IT to help. Nadia Sharif disabled Marcus's email and VPN accounts at 10:05 that day. She also downloaded logs from DesignHub, from the USB monitoring portal and from the email service (see evidence item 3).",
        "I didn't tell Ruth about my phone call with Marcus until Thursday 15 October, when she asked how the investigation was going. She asked me not to contact him again.",
        "Mr Okafor said Haven Kitchens' email to him quoted his reference number, KBK-2026-0418, which only appears on KBK quotes.",
        "Marcus's work PC (DESIGN-PC3) was given to our new designer, Tom, on 1 October. Clearview had reset it to factory settings before Tom started.",
        "## Possible causes considered",
        "1. Marcus copied designs onto a USB stick before he left.",
        "2. A client, such as Mrs Langley, showed our design to Haven Kitchens.",
        "3. Asha Patel, who is a friend of Marcus, passed designs to him.",
        "## Remedial action",
        "- Marcus's accounts have been disabled.",
        "- I changed the passwords on the IT folder sheet.",
        "- Ruth has asked a solicitor to write to Marcus and Haven Kitchens.",
        "## Conclusions",
        "We think Marcus copied designs onto a USB stick before he left. This doesn't explain how Haven had Mrs Langley's design, which was made after he left, so Asha may also be involved. We will keep an eye on her work."
      ]
    },
    {
      n: 2, title: "Junior designer's statement", kind: "text",
      lines: [
        "## Statement by Asha Patel, kitchen designer",
        "Written on Friday 16 October 2026 at 16:30, at the request of Ruth Adeyemi.",
        "I joined KBK in June 2025. Marcus trained me when I started, and we are friends. We have been out for a drink twice since he left, the last time on 3 October. We talked about his new job but not about any clients.",
        "I met Mrs Langley in the showroom on Friday 2 October. I created her design on DesignHub on Monday 5 October and finished it on Tuesday 6 October. I saved it as Langley_v2.dwg and emailed her the quote and a PDF of the drawing at 16:10 on 6 October.",
        "I was on holiday from Wednesday 7 to Sunday 11 October. I went to Lisbon with my sister. I didn't take my work laptop and I didn't log in to anything from KBK while I was away.",
        "When I came back on Monday 12 October I opened Langley_v2.dwg and saw that it showed 'last opened 09/10/2026 21:21 by m.webb'. I thought this was a mistake in DesignHub, because Marcus had left. I mentioned it to Paul on Wednesday 14 October after Mrs Langley phoned, but he said he would look into it.",
        "Before he left, Marcus told me he was going to 'take his portfolio with him', meaning examples of his own work. I didn't think he meant client designs.",
        "I have never given Marcus any KBK files or passwords. I don't know his Gmail address.",
        "Mrs Langley's design was in the /Clients/2026 folder, like all our current designs. Anyone with a DesignHub account can open any folder. I don't know why that is, but it has always been like that.",
        "I use the VPN about once a week from home. I've never been asked for a code or anything except my password.",
        "I know the IT folder in Paul's desk has everyone's passwords in it. Some of the designers know about it."
      ]
    },
    {
      n: 3, title: "DesignHub, USB and email logs (extract)", kind: "table",
      lines: [
        "## Combined log extract prepared by Nadia Sharif, Clearview IT",
        "Downloaded on Friday 16 October 2026 between 10:15 and 11:00: the DesignHub NAS access log (kept 90 days); the Clearview USB monitoring portal, which records USB storage devices plugged into KBK PCs (kept 90 days); and the email service's admin log (kept 30 days). Combined into one table by Nadia. Times are UK local time.",
        "> VPN = connected from outside the studio. 'Forward rule' rows are emails automatically forwarded by a user's email rule.",
        "| Date | Time | Source | Account | Event | Detail |",
        "| 02/09 | 09:12 | Email | m.webb | Notice of resignation sent | To ruth.adeyemi |",
        "| 02/09 | 17:48 | Email | m.webb | Inbox rule created | Name: 'quotes'. If subject contains 'quote' → forward to marcus.webb.design@gmail.com |",
        "| 14/09 | 12:30 | DesignHub | m.webb | Files opened | 38 files in /Clients/2026 |",
        "| 28/09 | 17:41 | USB | m.webb | Device connected to DESIGN-PC3 | SanDisk Ultra 64 GB, serial 4C531001 |",
        "| 28/09 | 17:43 | DesignHub | m.webb | Files copied | 1,140 files (11.2 GB) from /Clients to DESIGN-PC3 |",
        "| 28/09 | 18:22 | USB | m.webb | Device removed from DESIGN-PC3 | Serial 4C531001 |",
        "| 30/09 | 16:55 | DesignHub | m.webb | Logoff | DESIGN-PC3 |",
        "| 01/10 | 09:00 | – | – | DESIGN-PC3 reset to factory settings by Clearview | – |",
        "| 05/10 | 10:32 | DesignHub | a.patel | File created | /Clients/2026/Langley_v2.dwg |",
        "| 06/10 | 16:10 | Email | a.patel | Email sent | To Mrs Langley, subject 'Your KBK kitchen quote', PDF attached |",
        "| 06/10 | 16:10 | Email | m.webb | Forward rule | Copy of 'Your KBK kitchen quote' (Cc'd to designs@) forwarded to marcus.webb.design@gmail.com |",
        "| 09/10 | 21:16 | VPN | m.webb | Connected | From 82.17.96.4 |",
        "| 09/10 | 21:21 | DesignHub | m.webb | File opened | /Clients/2026/Langley_v2.dwg |",
        "| 09/10 | 21:24 | DesignHub | m.webb | Files copied | 14 files from /Clients/2026 to remote device |",
        "| 09/10 | 21:40 | VPN | m.webb | Disconnected | – |",
        "| 12/10 | 08:58 | DesignHub | a.patel | File opened | /Clients/2026/Langley_v2.dwg |",
        "| 13/10 | 11:02 | Email | m.webb | Forward rule | Copy of 'Re: quote – Okafor kitchen' forwarded to marcus.webb.design@gmail.com |",
        "| 14/10 | 15:31 | Email | m.webb | Sign-in | From 81.144.60.20 (KBK studio) |",
        "| 14/10 | 15:38 | Email | m.webb | Inbox rule deleted | Name: 'quotes' |",
        "| 16/10 | 10:05 | Email | admin | Account disabled | m.webb |",
        "| 16/10 | 10:05 | VPN | admin | Account disabled | m.webb |"
      ]
    },
    {
      n: 4, title: "Accounts, VPN and leaver details", kind: "text",
      lines: [
        "## Staff accounts",
        "Each member of staff has one account that is used for email, DesignHub and the VPN. Passwords are chosen by staff. When a new account is set up, Paul writes the password on a sheet in a folder labelled 'IT' in his desk drawer, 'in case someone is off sick'.",
        "Multi-factor authentication (MFA) is available on the email service but is not switched on. The VPN uses username and password only.",
        "## VPN",
        "The VPN runs on the studio router. Designers connect from home using the VPN app on their own laptop. It gives full access to DesignHub. The VPN log records the IP address each connection comes from.",
        "Before he left, Marcus connected to the VPN from home on 19 occasions in 2026. All of these came from 82.17.96.4.",
        "## When someone leaves",
        "KBK doesn't have a written leaver checklist. When Marcus left, Paul collected his door key and studio fob. His accounts were not disabled, because 'Clearview usually does that when we ask', and nobody asked.",
        "Clearview IT reset DESIGN-PC3 on 1 October because Paul asked for it to be ready for Tom. Clearview was not asked to disable any accounts at the same time.",
        "## USB monitoring",
        "Clearview's monitoring software on every KBK PC records the make, size and serial number of any USB storage device plugged in, and sends this to Clearview's portal. It does not block USB devices or record which files were copied to them.",
        "KBK does not issue USB sticks to staff. A SanDisk Ultra 64 GB stick with serial number 4C531001 has never been registered as KBK equipment.",
        "## DesignHub",
        "DesignHub's log records who opened, created, changed or copied files, and from which device. A copy 'to remote device' means the files were copied over the VPN to the computer that was connected.",
        "Staff have access to every client folder, including clients they don't work with.",
        "## Email",
        "When a quote is emailed to a client, the designer copies it to designs@kelvedonkitchens.co.uk. All four designers, including Marcus, receive the designs@ emails, so that anyone can answer a client if the designer is away.",
        "Marcus's contract of employment includes a restriction that he must not use KBK's confidential information or contact KBK's clients for 12 months after leaving."
      ]
    },
    {
      n: 5, title: "Network diagram", kind: "diagram",
      lines: [
        "## KBK studio network",
        "> Drawn by Nadia Sharif, Clearview IT, on Monday 19 October 2026.",
        "[[DIAGRAM]]",
        "## Notes on the network",
        "The studio's public IP address is 81.144.60.20. The router also runs the VPN server.",
        "The VPN only asks for a username and password. It can be used from any internet connection.",
        "Design PCs and the office PC connect to one switch. DesignHub is on the same network. There are no VLANs.",
        "Studio Wi-Fi (KBK-Studio) uses WPA2. Clients in the showroom use a separate guest Wi-Fi (KBK-Guest), which can't reach the studio network.",
        "Email is a cloud service and doesn't pass through the studio network.",
        "Leavers' PCs are normally reset by Clearview before they are given to someone else. There is no rule about how long a PC should be kept first.",
        "The workshop has its own broadband and isn't connected to the studio network."
      ],
      diagram: {
        w: 900, h: 480,
        nodes: [
          { id: "internet", x: 450, y: 40, label: "Internet", sub: "", shape: "cloud" },
          { id: "router", x: 450, y: 145, label: "Router / firewall / VPN", sub: "Public IP 81.144.60.20 · VPN: username + password", note: "Cloud email (not on this network)" },
          { id: "switch", x: 450, y: 255, label: "Switch", sub: "No VLANs" },
          { id: "pcs", x: 95, y: 385, label: "Design PCs 1–4", sub: "Windows 11 · USB monitoring" },
          { id: "office", x: 272, y: 385, label: "Office PC", sub: "Paul / admin" },
          { id: "nas", x: 450, y: 385, label: "DesignHub NAS", sub: "All client folders · log 90 days" },
          { id: "ap", x: 628, y: 385, label: "Wi-Fi AP (studio)", sub: "KBK-Studio · WPA2" },
          { id: "guest", x: 805, y: 385, label: "Wi-Fi AP (guest)", sub: "KBK-Guest · separate network" }
        ],
        links: [["internet", "router"], ["router", "switch"], ["switch", "pcs"], ["switch", "office"], ["switch", "nas"], ["switch", "ap"], ["switch", "guest"]]
      }
    },
    {
      n: 6, title: "Cyber security document – information security and incident policy", kind: "policy",
      lines: [
        "## Kelvedon Bespoke Kitchens – Information security and incident policy",
        "Version 1.0. Approved by Ruth Adeyemi, May 2025.",
        "## Passwords and accounts",
        "- Passwords must be kept secret and must never be written down.",
        "- Each person must only use their own account.",
        "- Staff must only access the client files they need for their work.",
        "## Removable media",
        "- Personal USB sticks or drives must not be used with KBK computers.",
        "## Staff leaving KBK",
        "- On a member of staff's last day, the Studio Manager must ask Clearview IT to disable all of their accounts.",
        "- KBK equipment, keys and fobs must be returned on the last day.",
        "## Incident management team",
        "The incident team shall be the Studio Manager (Team Leader), the Owner and Clearview IT.",
        "## Reporting and investigating incidents",
        "- Any suspected incident must be reported to the Studio Manager straight away.",
        "- The Studio Manager must contact Clearview IT on the same day.",
        "- Evidence must not be changed or deleted. Clearview IT will collect logs and copies of files.",
        "- Anyone suspected of being involved must not be told about the investigation until the Owner agrees.",
        "## Personal data",
        "- If client personal data may have been taken, the Owner must decide within 72 hours whether to report it to the Information Commissioner's Office (ICO).",
        "- Clients whose personal data may have been taken must be told if there is a high risk to them.",
        "## Remote working",
        "- Staff may use the VPN from home on a device that has up-to-date antivirus software. They must not let anyone else use their account.",
        "## Review",
        "This policy will be reviewed every year."
      ]
    }
  ],

  rounds: [
    {
      item: 1,
      clues: [
        { q: "Find the line where the suspect was warned about the investigation.", a: "I phoned Marcus on his mobile and asked him whether he had taken any designs", why: "Policy says anyone suspected mustn't be told until the Owner agrees. Tipping him off gave him time to delete copies or prepare an explanation." },
        { q: "Find the line where Paul changed the evidence himself.", a: "I deleted the rule", why: "Deleting the forwarding rule changed the account, against the policy. Logging in as Marcus also confuses the log: it now shows 'm.webb' signing in from the studio on 14 October." },
        { q: "Find the line showing evidence on the suspect's PC was lost.", a: "Clearview had reset it to factory settings before Tom started", why: "Any files, browser history or copies on DESIGN-PC3 were wiped on 1 October, two weeks before anyone suspected anything. Only the central logs survived." },
        { q: "Find the line that rules out the USB stick as the source of Mrs Langley's design.", a: "This doesn't explain how Haven had Mrs Langley's design, which was made after he left", why: "Paul spots the gap but jumps to Asha. Item 3 shows the real answer: Marcus's account, still active, connected over the VPN on 9 October." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 1?",
          options: [
            "A written report by Paul Garner, Studio Manager, at 12:00 on Tuesday 20 October, six days after the first client call. It's first-hand about his own actions (calls, logging in to Marcus's account). His account of the clients' calls, and of what Marcus said, is his own summary.",
            "A first-hand report written by Paul on 14 October, straight after Mrs Langley's phone call, and updated each day, so every event was recorded on the day it happened and nothing has been forgotten. Because Paul wrote it each day, it also includes the exact words Marcus used on the phone, which can be used as proof of what he said.",
            "A report written by Nadia Sharif of Clearview IT after examining the logs, then signed by Paul as Team Leader and by Ruth as Owner, with a hash value of the PDF recorded.",
            "A record of a recorded phone call between Paul and Marcus on 14 October, transcribed by the solicitor Ruth instructed."],
          a: 0, why: "Who, when (Tuesday 20 October), what's first-hand and what's summarised. There's no recorded call or solicitor transcript." },
        { field: "reliability", q: "How reliable is evidence item 1?",
          options: [
            "Fully reliable, because Paul is the Studio Manager and leads the incident team, so his suspicion of Asha should be treated as a finding of the investigation and acted on. Paul knows the designers better than anyone else in the business, so his judgement about who was involved should carry more weight than computer logs, which can be wrong.",
            "Partly reliable. Paul's account of what he did is honest and detailed, including actions that went against the policy. But his conclusions (the USB stick, then Asha) aren't tested against the logs. And he has a reason to play down his own mistakes: the password folder, no leaver process.",
            "Unreliable, because Paul made several mistakes during the investigation, so nothing in his report can be used, including when the clients called and what they said.",
            "Highly reliable, because it is supported by Marcus, who confirmed on the phone that Haven had come up with similar ideas independently."],
          a: 1, why: "Separate what he did (reliable) from what he concluded (untested), and note his possible bias." },
        { field: "conclusion", q: "Which is the best 'Conclusions' entry for evidence item 1?",
          options: [
            "The report proves that Asha passed Mrs Langley's design to Marcus, because she is his friend and the design was created after he left.",
            "The report proves that Mrs Langley showed her design to Haven Kitchens, because clients often get several quotes for an expensive kitchen.",
            "The report shows designs reached a rival, including one made after Marcus left. That means the USB-stick theory is incomplete. It also shows serious procedure failures: tipping off the suspect, logging in as him and deleting the rule, late involvement of IT. Its suspicion of Asha isn't supported by anything in it.",
            "The report shows the incident has been dealt with, because Marcus's accounts are disabled and the passwords on the IT sheet have been changed. The solicitor's letter will stop Haven Kitchens using the designs, so there's no need to investigate how they were taken, or to look at the logs Clearview collected. Paul also printed the forwarded emails, so KBK has a full record."],
          a: 2, why: "Say what the item shows and where its reasoning breaks down." }
      ]
    },
    {
      item: 2,
      clues: [
        { q: "Find the line that shows someone opened Mrs Langley's design while Asha was away.", a: "last opened 09/10/2026 21:21 by m.webb", why: "DesignHub recorded Marcus's account opening the file during Asha's holiday. Item 3 confirms it with a VPN connection at 21:16 that night." },
        { q: "Find the line that gives Asha an alibi for 9 October.", a: "I didn't log in to anything from KBK while I was away", why: "It's checkable: item 3 shows no a.patel activity between 6 and 12 October. Being his friend isn't evidence of involvement." },
        { q: "Find the line showing a warning was passed to Paul but not acted on.", a: "he said he would look into it", why: "Asha reported the 'last opened by m.webb' entry on 14 October. It was the strongest lead, and the report ignores it." },
        { q: "Find the line that shows the password folder is a known weakness.", a: "the IT folder in Paul's desk has everyone's passwords in it", why: "Policy says passwords must never be written down. Anyone who knew about the folder could use anyone's account, which affects who could have used 'm.webb'." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 2?",
          options: [
            "A first-hand written statement by Asha Patel, designer, at 16:30 on Friday 16 October, at the Owner's request, about ten days after the events she describes. She has been named as a possible suspect, so she has a strong interest in how it is read.",
            "A statement recorded by Clearview IT during an interview with Asha, checked line by line against the DesignHub log before she signed it on 16 October.",
            "A transcript of a conversation between Asha and Marcus on 3 October, which she recorded on her phone and gave to Ruth Adeyemi with her statement.",
            "A statement written by Paul Garner on Asha's behalf, based on what she told him on 14 October, and then signed by Asha on 16 October without changes, after Ruth had read it and agreed it with Clearview IT and the solicitor. Because three people approved it, it is more reliable than a normal statement, and it can be treated as an agreed record of what happened."],
          a: 0, why: "Who, when, how, and her interest as a suspect. The other options describe evidence that doesn't exist." },
        { field: "detail", q: "Which detail from item 2, linked to another item, matters most?",
          options: [
            "Asha went for a drink with Marcus on 3 October, which shows she was in contact with him while she was designing Mrs Langley's kitchen, and so she is the most likely person to have passed it on. Their meeting was only two days before she started the design, and Paul has already said in item 1 that she may be involved, so the two items support each other.",
            "Marcus said he would take his 'portfolio' with him, which proves he planned to steal client designs, so no other evidence about what happened is needed.",
            "Asha sent Mrs Langley a PDF on 6 October, which proves the design was in the client's hands, so Mrs Langley must have passed it to Haven.",
            "The 'last opened 09/10/2026 21:21 by m.webb' entry matches item 3: a VPN connection by m.webb at 21:16 from 82.17.96.4, then Langley_v2.dwg opened at 21:21 and 14 files copied. All while Asha was in Lisbon and after Marcus had left."],
          a: 3, why: "Chain it: her observation → the log → the IP he always used from home (item 4)." },
        { field: "reliability", q: "How reliable is evidence item 2?",
          options: [
            "Unreliable, because she is Marcus's friend and is under suspicion, so anything she says must be assumed to be untrue.",
            "Fully reliable, because she reported the m.webb entry herself, which proves she is innocent and that everything she says is true. Someone who was involved would never point investigators towards a log entry that might involve them, so her statement can be accepted in full without checking it against item 3.",
            "Fairly reliable where it can be checked: her design dates, the email time and the 'last opened' entry all match item 3. Her holiday and her denial of passing files can't be fully checked from this evidence, but no log contradicts them.",
            "Unreliable, because she wasn't in the studio on 9 October, so she can't know who opened the file."],
          a: 2, why: "Reliability goes up when checkable details match the logs. Say which parts can't be checked." }
      ]
    },
    {
      item: 3,
      clues: [
        { q: "Find the row showing Marcus set up a way to keep receiving client quotes after he left.", a: "Name: 'quotes'. If subject contains 'quote'", why: "Created on the day he resigned. Because his account wasn't disabled, it kept forwarding client quotes (including Langley's and Okafor's) to his Gmail after he left." },
        { q: "Find the row showing the bulk copy before he left.", a: "1,140 files (11.2 GB)", why: "Two days before his last day, with an unregistered USB stick plugged in at 17:41 and removed at 18:22. The log shows a copy to the PC, not to the stick, so this is strong circumstantial evidence, not proof." },
        { q: "Find the row proving his account was used after he had left.", a: "| 09/10 | 21:16 | VPN | m.webb | Connected |", why: "Nine days after he left, from 82.17.96.4, his usual home IP (item 4). Using an account you're no longer authorised to use may be an offence under the Computer Misuse Act." },
        { q: "Find the row that explains how Haven got the Okafor quote.", a: "Re: quote – Okafor kitchen", why: "Forwarded automatically to his Gmail on 13 October. That's client personal data leaving KBK, which raises the ICO question." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 3?",
          options: [
            "Copied by Paul Garner from Marcus's email account on 14 October, when he logged in using the password from the IT folder, and printed with the six forwarded emails.",
            "Recovered by Clearview IT from DESIGN-PC3 using forensic software, after the PC was returned from Tom on 16 October. The forensic software recovered the deleted files from the reset, along with the list of files copied to the USB stick and the VPN history. The recovered data includes a full list of the files that were copied onto the SanDisk stick, together with the date and time of each copy, so it can be compared directly with the DesignHub log.",
            "Supplied by Haven Kitchens' solicitor in response to Ruth's letter, as proof of what Marcus brought with him when he joined.",
            "Three logs downloaded by Nadia Sharif (Clearview IT) between 10:15 and 11:00 on Friday 16 October: DesignHub (kept 90 days), the USB monitoring portal (90 days) and the email admin log (30 days). Combined by hand into one table. No hash recorded. Paul had already logged in to the account and deleted the rule two days earlier."],
          a: 3, why: "Who, when, the sources and how long each keeps data, what came before, and what's missing. DESIGN-PC3 had been wiped on 1 October." },
        { field: "reliability", q: "How reliable is evidence item 3?",
          options: [
            "High: three separate automatic systems, held off the user's PC, that agree with each other and with Asha's statement. Limits: an account name isn't proof of the person (passwords were kept in a folder). The USB log doesn't show which files went to the stick. The email log was affected by Paul's login. It was combined by hand.",
            "Unreliable, because it was put together by Clearview IT, who also failed to disable Marcus's accounts, so they have a reason to change the log to protect themselves.",
            "Fully reliable and complete, because the logs show exactly which files were copied onto the USB stick and prove they were given to Haven Kitchens. The USB portal records the name of every file copied, and the email log shows what Marcus did with each forwarded email after it reached his Gmail account. That means it can be treated as complete for the period after 30 September, and every forwarded email must have been sent by Clearview, so the log should be put aside until Nadia explains what she did.",
            "Unreliable, because the email log only goes back 30 days, so none of the email entries from September can be real."],
          a: 0, why: "Strong because the sources are independent and agree. Name the precise limits, especially the password folder, which weakens 'm.webb = Marcus'." },
        { field: "conclusion", q: "Which conclusion does item 3 best support?",
          options: [
            "Asha used Marcus's account on 9 October to copy Mrs Langley's design, because she knew where the password folder was and was friends with Marcus. She could have logged in from Lisbon using the hotel Wi-Fi, which would explain why the connection came from outside the studio, and she'd know which file to look for because she designed it.",
            "The m.webb account was used in three ways: an email rule forwarding quotes to a personal Gmail from the day he resigned, a bulk copy with an unregistered USB stick plugged in on 28 September, and a VPN login from his usual home IP on 9 October that opened and copied Langley_v2.dwg.",
            "Nothing suspicious happened before 30 September, because Marcus was still an employee and was allowed to access all client files.",
            "A hacker got into DesignHub on 9 October, because connections from outside the studio over the VPN are always a sign of an external attack."],
          a: 1, why: "It was 82.17.96.4, the same IP as 19 earlier home connections (item 4). Asha was abroad, and her own account shows no activity." }
      ]
    },
    {
      item: 4,
      clues: [
        { q: "Find the line that links the 9 October VPN connection to Marcus personally.", a: "All of these came from 82.17.96.4", why: "The same home IP he used 19 times as an employee. That makes it far more likely to be him than someone else using his password." },
        { q: "Find the line that explains why his account still worked after he left.", a: "His accounts were not disabled", why: "No leaver checklist, and nobody asked Clearview. The policy says disable accounts on the last day." },
        { q: "Find the line showing why the USB log can't prove what was taken.", a: "It does not block USB devices or record which files were copied to them", why: "We know a stick was connected and that 1,140 files were copied to the PC. We can't prove they went onto the stick." },
        { q: "Find the line explaining why Marcus received client quotes in the first place.", a: "All four designers, including Marcus, receive the designs@ emails", why: "His inbox rule caught quotes sent to designs@, including Asha's quote to Mrs Langley. Shared mailboxes need removing on leaving too." }
      ],
      mcq: [
        { field: "method", q: "Which is the best 'Method of acquiring the evidence' entry for evidence item 4?",
          options: [
            "A forensic report produced by Clearview IT after examining Marcus's home laptop, which the solicitor obtained from Haven Kitchens.",
            "Background information about KBK's accounts, VPN, leaver process, USB monitoring and email, apparently compiled by Clearview IT and KBK. The author and date aren't stated, and parts (such as the leaver process) depend on Paul's own account.",
            "A first-hand statement by Marcus Webb explaining how he used KBK's systems, written for the solicitor after he received Ruth's letter.",
            "Information downloaded from the router's VPN log by Paul Garner on 14 October, when he logged in to Marcus's account. Because Paul downloaded it himself, it's a first-hand record, and it was taken before Clearview became involved, so it can't have been changed by them, which makes it the most reliable item in the case."],
          a: 1, why: "When the author isn't stated, say so, and say which parts rely on someone with an interest." },
        { field: "detail", q: "Which detail from item 4 changes the investigation most?",
          options: [
            "Staff can access every client folder, which proves that any of the four designers could have taken the files, so the investigation can't identify who did it. The open folders mean the logs can't be used to tell one designer from another, because everyone had the same access and anyone could have used any account from the IT folder.",
            "KBK doesn't issue USB sticks, which proves that the SanDisk stick belonged to Tom, the new designer, who used DESIGN-PC3 after Marcus left.",
            "Marcus's 19 previous VPN connections all came from 82.17.96.4, the same IP as the 9 October connection. And his accounts were never disabled. Together they explain how a design made after he left reached Haven.",
            "MFA is available on the email service, which proves that the email rule couldn't have been created by Marcus, because MFA would have stopped him."],
          a: 2, why: "Item 3 shows the stick was used on 28 September, before Tom started. MFA wasn't switched on, so the last option misreads the evidence." },
        { field: "conclusion", q: "Which 'Conclusions' entry for item 4 is strongest?",
          options: [
            "Item 4 shows Marcus is entirely responsible and KBK did nothing wrong, because his contract already banned him from using KBK's designs.",
            "Item 4 shows that the incident was caused by the VPN, which is insecure, so KBK should stop all home working and stop using DesignHub. Paper files would mean designers can only take what they can carry, and nothing could be accessed from home, which removes the risk completely while the business decides on new systems over the next year.",
            "Item 4 shows the USB monitoring proves what files Marcus took, so KBK has all the evidence it needs for the solicitor. The serial number 4C531001 can be matched to Marcus's stick when the solicitor recovers it from Haven, and the portal's list of copied files will show which designs are on it.",
            "Item 4 explains how access continued after Marcus left (accounts never disabled, the designs@ mailbox, VPN with password only), links the 9 October login to his home IP, and shows weaknesses KBK must fix: written passwords, open access to all client folders, no leaver process. It also limits what the USB log can prove."],
          a: 3, why: "Balance: what it shows about Marcus, what it shows about KBK's own weaknesses, and its limits." }
      ]
    },
    {
      item: 5,
      clues: [
        { q: "Find the line that shows the VPN connection didn't come from the studio.", a: "The studio's public IP address is 81.144.60.20", why: "The 9 October VPN connection came from 82.17.96.4, not the studio. Paul's 14 October sign-in is the one that shows 81.144.60.20." },
        { q: "Find the line that rules out a client in the showroom as the route.", a: "which can't reach the studio network", why: "Showroom clients use a separate guest Wi-Fi, so Mrs Langley couldn't have reached DesignHub." },
        { q: "Find the line showing the VPN relies only on something you know.", a: "The VPN only asks for a username and password", why: "With no MFA, anyone with the password (Marcus, or anyone who'd seen the IT folder) can connect from anywhere." }
      ],
      mcq: [
        { field: "reliability", q: "How reliable is the network diagram?",
          options: [
            "Fairly reliable: drawn by the IT company, three days after the logs were taken. It's a hand-drawn summary rather than a scan, but it agrees with the IPs and VPN details in items 3 and 4.",
            "Unreliable, because it doesn't show Marcus's home network or Haven Kitchens' systems, so it can't be used to work out how the designs reached Haven. It also doesn't show which devices were connected on 9 October, so it can't support any conclusion about the VPN at all, and should be given no weight in the overall analysis.",
            "Fully reliable, because it shows every connection made to the studio network during the incident, including the VPN connection on 9 October.",
            "Unreliable, because the workshop isn't shown on it, and the workshop is where the kitchens are made, so it is incomplete."],
          a: 0, why: "Say who drew it, when and how, and check it against the other items." },
        { field: "conclusion", q: "Which conclusion does item 5 support?",
          options: [
            "The guest Wi-Fi was used to steal the designs, because clients in the showroom can connect to it, and Mrs Langley was in the showroom on 2 October.",
            "The VPN was the remote route to DesignHub on 9 October, and it relies only on a password. The guest Wi-Fi is separate, which rules out the showroom. The flat studio network gives every design PC access to DesignHub.",
            "The workshop was the route used, because it has its own broadband and isn't controlled by Clearview IT. Kitchens are built at the workshop from the designs, so the drawings must have been taken from there by someone who works on the workshop computers and had access to the finished plans.",
            "The diagram proves the studio network is secure, because it has a firewall, WPA2 and a separate guest network, so no changes are needed."],
          a: 1, why: "Use the diagram to rule routes in and out." }
      ]
    }
  ],

  alternatives: [
    { cause: "A client (e.g. Mrs Langley) showed KBK's design to Haven", verdict: "no",
      for: "Clients often get several quotes, and Mrs Langley had a PDF of her design.",
      against: "She says she showed no one. Haven contacted her first (she didn't approach them). Three clients were approached in one week, and the Okafor and Langley quotes were forwarded to Marcus's Gmail (item 3)." },
    { cause: "Asha Patel passed designs to Marcus", verdict: "no",
      for: "She's Marcus's friend, met him on 3 October, and knew about the password folder.",
      against: "No a.patel activity from 6 to 12 October. The 9 October access came from m.webb on Marcus's home IP. She reported the 'last opened by m.webb' entry herself." },
    { cause: "Marcus copied designs to a USB stick before he left", verdict: "partly",
      for: "An unregistered USB stick was plugged in at 17:41 on 28 September, and 1,140 files were copied from /Clients to that PC. Okafor and Brennan were his clients.",
      against: "The USB log can't show which files went to the stick, and the PC was wiped on 1 October. It can't explain Langley_v2.dwg, which was created on 5 October." },
    { cause: "Marcus used his still-active account after leaving (VPN and email rule)", verdict: "yes",
      for: "The 'quotes' forwarding rule created on the day he resigned, which kept forwarding client quotes in October. The VPN connection on 9 October from his usual home IP, which opened Langley_v2.dwg and copied 14 files. Accounts never disabled.",
      against: "An account name isn't the person: passwords were written in Paul's IT folder. But the home IP makes someone else much less likely." },
    { cause: "An outside hacker", verdict: "no",
      for: "The VPN uses only a password, and passwords were written down.",
      against: "The connection came from the same IP as Marcus's 19 earlier home connections. The forwarding went to a Gmail address in his name. Nothing suggests an unknown attacker." }
  ],
  overall: {
    q: "Which overall conclusion would reach Band 4 for Activity 4?",
    options: [
      "The most probable cause is that Marcus copied 1,140 files onto a USB stick on 28 September and gave them to Haven Kitchens. Mrs Langley's design must have been passed on by Asha, who is his friend and met him on 3 October. KBK should disable Marcus's accounts, watch Asha's work, and ask the solicitor to recover the USB stick from Haven.",
      "The most probable cause is that a client showed KBK's design to Haven Kitchens when getting a second quote, and Haven then contacted other KBK clients it already knew about from local advertising. The logs only show normal use of KBK's systems by staff, which is expected. The similarities between the designs are probably coincidence.",
      "The most probable cause is a hacker who used the VPN, which only needs a password, and who found Marcus's password in the IT folder. The hacker then sold the designs to Haven Kitchens. KBK should buy a better VPN and a stronger firewall, and report the incident to the police as a hacking offence.",
      "The most probable explanation is that Marcus took designs and client details both before and after leaving: a bulk copy with an unregistered USB stick plugged in (28 Sept), a forwarding rule sending quotes to his Gmail (from 2 Sept), and a VPN login on 9 Oct from his usual home IP that opened and copied Langley_v2.dwg (items 2–4). Asha is ruled out by her lack of log activity and the IP, and a client leak by the forwarded quotes. Limits: account ≠ person (written passwords), the USB contents are unknown, the PC was wiped, and Paul changed the email account."
    ],
    a: 3,
    why: "Band 4 means a chain of evidence before AND after leaving, dealing with each alternative, and the limits."
  },

  breaches: [
    { did: "Marcus's accounts were still active two weeks after he left.", rule: "the Studio Manager must ask Clearview IT to disable all of their accounts.", area: "adherence" },
    { did: "Paul phoned Marcus and asked him about the designs before telling Ruth.", rule: "Anyone suspected of being involved must not be told about the investigation until the Owner agrees.", area: "adherence" },
    { did: "Paul logged in as Marcus and deleted the 'quotes' rule.", rule: "Evidence must not be changed or deleted.", area: "adherence" },
    { did: "Clearview IT wasn't contacted until Friday 16 October, two days after Mrs Langley's call.", rule: "The Studio Manager must contact Clearview IT on the same day.", area: "adherence" },
    { did: "Everyone's passwords were kept on a sheet in Paul's desk.", rule: "Passwords must be kept secret and must never be written down.", area: "procedure" },
    { did: "A personal SanDisk USB stick was plugged into DESIGN-PC3.", rule: "Personal USB sticks or drives must not be used with KBK computers.", area: "procedure" },
    { did: "Marcus opened 38 client files on 14 September, and designers can open every client's folder.", rule: "Staff must only access the client files they need for their work.", area: "procedure" }
  ],
  areas: [
    { key: "adherence", name: "Adherence to forensic procedures", q: "Which improvement best addresses how the investigation was CARRIED OUT?",
      options: [
        "Make the Studio Manager responsible for all future investigations, and give him more time to carry them out, so that he can interview suspects quickly and fix problems such as email rules himself.",
        "Buy a new email system that doesn't allow inbox rules, so that staff can't forward emails, and stop all home working until the investigation is complete.",
        "Agree a written 'insider incident' procedure. Tell no suspect anything until the Owner agrees. Call Clearview IT the same day. Clearview, not managers, preserves evidence: they export the email account and its rules, take copies of logs, record hashes, and only then disable accounts. Quarantine leavers' PCs for 30 days before reuse. Here, that would have kept the rule, DESIGN-PC3 and a clean log, and avoided tipping off Marcus.",
        "Ask the solicitor to carry out any future investigations, because a legal letter has already been sent, and solicitors know more about evidence than IT companies, so KBK won't need to collect anything itself."],
      a: 2, why: "Specific steps tied to each failure here (tip-off, changing the account, the PC being wiped, the delay)." },
    { key: "procedure", name: "Forensic procedure and protection measures", q: "Which set of improvements is strongest for this incident?",
      options: [
        "A leaver checklist that disables every account (email, VPN, DesignHub, designs@) at the end of the last day, and checks for forwarding rules when notice is given. MFA on email and the VPN. Destroy the IT password sheet and use a password manager. Block personal USB storage. Limit each designer to their own clients' folders. Together these close every route Marcus used.",
        "Install CCTV in the design studio, so that anyone plugging in a USB stick can be seen, and make all designers sign a new confidentiality agreement. If someone did take designs, the CCTV recording and the signed agreement would give KBK strong evidence for a court case, which would stop other staff doing the same thing.",
        "Replace DesignHub with a new NAS from a different manufacturer, because the current one recorded the access but didn't stop it.",
        "Change everyone's password every month, and make passwords at least 16 characters long, so that nobody can guess them."],
      a: 0, why: "Each measure maps to a route used: active account, forwarding, VPN password, USB, open folders." },
    { key: "documentation", name: "Security documentation", q: "Which documentation change would most help prevent a repeat?",
      options: [
        "Remove the section on removable media, because Clearview's monitoring software already records USB sticks, so a written rule isn't needed.",
        "Add a sentence saying staff must be loyal to KBK, and that anyone who leaves to work for a competitor will have their final pay held back until KBK has checked their work. This would make staff think twice before taking designs, because they would lose money if KBK found anything, and it wouldn't cost KBK anything to add to the policy.",
        "Make the policy apply only to designers, because they are the only staff who handle designs, so other staff don't need to read it.",
        "Add a written leaver checklist with named responsibilities and a signed record (accounts, shared mailboxes, forwarding rules, devices), a 'notice period' check of access logs, an evidence section saying who collects evidence (Clearview) and who must not touch it (managers), and an ICO decision record for client data."],
      a: 3, why: "The policy already said 'disable on the last day', but there was no checklist or record, so it didn't happen. Name the sections and how they close the gap." }
  ],

  write4: {
    item: 3,
    prompt: "Write the full Activity 4 template entry for evidence item 3 (the DesignHub, USB and email logs). Use all four headings.",
    model: [
      "Method of acquiring the evidence: Three logs downloaded by Nadia Sharif of Clearview IT between 10:15 and 11:00 on Friday 16 October: the DesignHub NAS access log (kept 90 days), Clearview's USB monitoring portal (90 days) and the email service admin log (30 days). Combined into one table by hand. No hash values recorded. Before they were taken, Paul had logged in to m.webb's email and deleted the 'quotes' rule (14 October), and DESIGN-PC3 had been reset (1 October).",
      "Evidence detail: On 2 September at 17:48, the day he resigned, m.webb created the rule 'quotes', which forwarded any email with 'quote' in the subject to marcus.webb.design@gmail.com. On 28 September an unregistered SanDisk 64 GB stick (serial 4C531001) was connected to DESIGN-PC3 from 17:41 to 18:22, and at 17:43 1,140 files (11.2 GB) were copied from /Clients to that PC. After he left, the rule forwarded Asha's quote to Mrs Langley (6 October) and the Okafor quote (13 October). On 9 October at 21:16 m.webb connected by VPN from 82.17.96.4, opened Langley_v2.dwg at 21:21 and copied 14 files at 21:24. Asha's account shows no activity from 6 to 12 October.",
      "Evidence reliability: High. Three independent automatic systems agree with each other, with Asha's 'last opened' observation (item 2), and with Marcus's usual home IP (item 4). Limits: an account name doesn't prove who was typing, especially with passwords in Paul's IT folder. The USB log can't show which files went onto the stick. The email log includes Paul's own login and deletion. Combined by hand, with no hash.",
      "Conclusions: Marcus's account was used both before and after he left: a planned forwarding rule, a bulk copy alongside a personal USB stick, and VPN access nine days after leaving that took the design Haven used. That explains all three clients, rules out Asha, and makes a client leak unlikely. The forwarding of client quotes means personal data left KBK, so an ICO decision is needed."
    ],
    checks: [
      "I named all three sources, who took them, when, and how long each keeps data",
      "I said what had already been changed (Paul's login, PC reset) and that there was no hash",
      "I quoted dates, times, the USB serial, file counts and the IP",
      "I covered access both before AND after he left",
      "I linked to at least two other items (2 and 4)",
      "I gave the limits (account ≠ person, USB contents unknown)",
      "My conclusion deals with Asha and with the ICO question"
    ]
  },
  write5: {
    prompt: "Write one Activity 5 section: 'The security documentation'. Give at least three weaknesses, each with an improvement and how it prevents a repeat.",
    model: [
      "No leaver checklist: The policy says accounts must be disabled on the last day, but there was no checklist and no record, so Marcus's accounts stayed active for 16 days. Improvement: a written leaver checklist, signed by the Studio Manager and Clearview on the last day, covering email, VPN, DesignHub, shared mailboxes (designs@), forwarding rules, devices and fobs. A signed record makes it obvious if a step is missed, and stops access after leaving.",
      "Nothing about the notice period: Marcus created the forwarding rule on the day he resigned and copied 1,140 files four weeks later. Improvement: a 'notice period' section. When someone resigns, Clearview checks their forwarding rules and USB use straight away, and reviews DesignHub access each week until they leave. This would have caught the rule on 2 September and the bulk copy on 28 September.",
      "No guidance on who handles evidence: The policy says evidence must not be changed, but not who should collect it, so Paul logged in as Marcus and deleted the rule himself. Improvement: an evidence section that names Clearview as the only people who collect evidence, lists what to export first (mailbox, rules, logs, the PC image), and says managers must not log in to a suspect's account. That keeps evidence that could be used in a legal claim.",
      "Personal data: Client names, addresses and quotes were forwarded to a personal Gmail, but the policy only gives a deadline, not a process. Improvement: an ICO decision form with the 72-hour clock starting when the incident is found, and a template letter for affected clients. That meets KBK's UK GDPR duty and keeps clients' trust."
    ],
    checks: [
      "Each weakness is specific to THIS incident",
      "Each weakness names what the policy says or doesn't say",
      "Each improvement names the new section or record",
      "Each improvement explains HOW it prevents a repeat",
      "I covered the leaver process",
      "I covered evidence handling",
      "I covered personal data / the ICO"
    ]
  }
});
