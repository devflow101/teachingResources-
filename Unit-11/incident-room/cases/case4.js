/* Incident Room – Case 4: Ridgeway Haulage. Original scenario at Pearson Unit 11 Part B difficulty. Not Pearson material. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "rhl",
  title: "Ridgeway Haulage",
  short: "RHL",
  incident: "20261102-01",
  tagline: "Monday, 06:15. Every file on the server ends in .lockd. Thirty lorries are waiting for their routes.",
  intro: ["&gt; RIDGEWAY HAULAGE LTD // THURLBY DEPOT · 30 VEHICLES", "&gt; SUN 01 NOV 2026 · 02:47 · RDP LOGON · ACCOUNT 'scanner' · <span class='red'>SUCCESS</span>", "&gt; 04:05 · FS01 · 48,211 FILES · <span class='red'>ENCRYPTED (.lockd)</span>"],

  brief: [
    "## Set task brief",
    "Ridgeway Haulage Ltd (RHL) is a family-owned road haulage company based at a depot on the edge of Thurlby. It has 30 lorries, 41 drivers and seven office staff. It is owned and managed by Gary Pike.",
    "The office runs on one Windows server (FS01) that holds shared files, the route-planning database, drivers' records and the accounts. Office staff use five PCs. Drivers use tablets in their cabs to receive routes and delivery notes.",
    "IT support is provided by NorthByte Solutions, a small IT company, under a contract of four hours a month.",
    "## Client brief",
    "You produced a cyber security risk assessment for RHL two years ago. Gary Pike has asked you to review the investigation of a cyber security incident.",
    "In the early hours of Sunday 1 November 2026 the server's files were encrypted by ransomware. The office found the problem at 06:15 on Monday 2 November. Routes couldn't be sent to drivers until Tuesday afternoon.",
    "RHL's Office Manager led the investigation and has written a report. Gary wants to know how the attackers got in, whether the investigation was handled properly, and what must change.",
    "## Evidence items from the security incident at RHL",
    "Evidence items include:",
    "- 1. Office Manager's report",
    "- 2. Transport Planner's statement",
    "- 3. Server security log and firewall log (extract)",
    "- 4. Server, backup and remote access details",
    "- 5. Network diagram",
    "- 6. Cyber security document – incident management and backup policy"
  ],

  evidence: [
    {
      n: 1, title: "Office Manager's report", kind: "text",
      lines: [
        "## Cyber security incident report. Incident number 20261102-01",
        "Thursday 5 November 2026, 16:00. Sandra Kerr, Office Manager, Ridgeway Haulage Ltd.",
        "## Team members",
        "Sandra Kerr: Office Manager (Team Leader)",
        "Dev Malik: Transport Planner",
        "Luke Brennan: NorthByte Solutions",
        "Gary Pike: Owner",
        "## Situation",
        "Dev Malik phoned me at 06:40 on Monday 2 November. He said he couldn't open the route-planning system and that every file on the server had a new ending, '.lockd'. There was a note on the desktop of every office PC called README_RESTORE.txt.",
        "He told me he had already switched the server off at the wall to stop it spreading (see evidence item 2).",
        "I arrived at 07:05 and phoned Gary, who came in at 07:30. I phoned NorthByte at 07:15. Their office opens at 09:00, so I left a message. Luke Brennan from NorthByte phoned back at 09:10 and arrived at 10:00.",
        "The ransom note said our files had been encrypted and 'copied to our servers'. It asked for 3 Bitcoin within 72 hours, or our files would be 'published and destroyed'. Gary said we would not pay.",
        "While we waited, drivers were given routes by phone. Eleven deliveries were late on Monday and four customers complained.",
        "At 08:15 Gary searched online for 'LOCKD ransomware' on his phone. He found news stories saying that LOCKD attackers usually get in through Remote Desktop, and that paying doesn't always get files back.",
        "## The investigation",
        "Luke switched the server on at 10:20, without connecting it to the network. He photographed the ransom note and the list of encrypted folders. He copied the Windows security log onto a USB memory stick (see evidence item 3).",
        "Luke said the backup drive plugged into the server had also been encrypted. The last good backup was the weekly cloud backup to SafeStore, from Sunday 25 October.",
        "At 13:00 on Monday Luke wiped the server and started reinstalling it from the SafeStore backup. The server was working again by 14:30 on Tuesday 3 November. All changes since 25 October had to be typed in again from paper records.",
        "Luke checked the five office PCs with antivirus software. Only one problem was found: the accounts PC had quarantined a file called Invoice_Oct.zip on Friday 30 October.",
        "Luke said that he hadn't seen the 'support2' account before, and that he deleted it from the server before starting the rebuild. He kept the USB memory stick with the security log in his laptop bag.",
        "On Tuesday Luke checked the router and told us it was 'working normally'. He downloaded the firewall log on Wednesday afternoon when I asked for it.",
        "## Possible causes considered",
        "1. A phishing email. Kim, our accounts clerk, opened an email with an attachment on Friday 30 October. It said it was an invoice from a fuel supplier. We think the ransomware may have come in this way.",
        "2. Craig Holt, a driver we dismissed on 16 October. He was angry when he left and said we would 'regret it'.",
        "## Remedial action",
        "- The server was rebuilt from the cloud backup.",
        "- All staff passwords were changed.",
        "- Kim was given phishing awareness training on Wednesday 4 November.",
        "- We have reported Craig Holt to the police.",
        "## Conclusions",
        "We believe the ransomware came from the phishing email opened by Kim on 30 October. The antivirus software may not have removed it completely. Now that the server has been rebuilt and passwords changed, we think the risk has been removed."
      ]
    },
    {
      n: 2, title: "Transport Planner's statement", kind: "text",
      lines: [
        "## Statement by Dev Malik, Transport Planner",
        "Written on Monday 2 November 2026 at 11:30.",
        "I start at 06:00 every weekday so that routes are ready for the drivers by 07:00. I arrived at 06:05 on Monday 2 November and logged on to the planning PC.",
        "At 06:15 I tried to open the route-planning system and got an error saying the database couldn't be found. When I looked in the shared drive on the server, every file had '.lockd' at the end of its name. I couldn't open any of them.",
        "There was a text file on my desktop called README_RESTORE.txt. It said the files had been encrypted and gave a website to visit. I didn't visit it.",
        "I'd read that ransomware spreads across networks, so at about 06:30 I went into the server cupboard and pulled the server's power cable out of the wall socket. The server screen was showing a black window with lines of text scrolling quickly. I didn't read what it said.",
        "I then unplugged the network cables from the other office PCs.",
        "I phoned Sandra at 06:40. While I waited I took a photo of the ransom note on my phone and wrote down the time I'd found it.",
        "The drivers started to arrive at 06:45. I gave them their routes from memory and from the paper delivery sheets for that day.",
        "On Friday 30 October I worked until 17:30. Everything was normal. Nobody was in the office over the weekend, as far as I know. The depot gate has a camera, and the yard manager told me no one came in on Saturday or Sunday except the night security patrol.",
        "I sometimes work from home in the evening to plan the next day's routes, but I use the RouteLink website for that, not the server. I don't know the password for any account except my own.",
        "Kim told me on Friday afternoon that she'd opened an attachment by mistake and that a warning had popped up saying a threat had been 'quarantined'. She asked me if she should tell anyone. I told her the antivirus had dealt with it, so not to worry."
      ]
    },
    {
      n: 3, title: "Server security log and firewall log (extract)", kind: "table",
      lines: [
        "## FS01 Windows security log and router firewall log – combined extract",
        "Security log copied from FS01 by Luke Brennan (NorthByte) on Monday 2 November 2026 at about 10:40, onto a NorthByte USB memory stick. Firewall log downloaded by Luke from the router's admin page on Wednesday 4 November at 15:00. Combined into one table by Luke. Times are UK time (GMT).",
        "> Logon type 10 = Remote Desktop (RDP). Event 4625 = failed logon; 4624 = successful logon; 4720 = user account created; 4732 = user added to a group. 'Router' rows come from the firewall log.",
        "| Date | Time | Source | Event | Account | Detail |",
        "| 30/10 | 14:12 | FS01 | 4624 Logon (type 3) | kim.ashby | From ACCOUNTS-PC 192.168.1.23 |",
        "| 30/10 | 14:13 | ACCOUNTS-PC | Defender | kim.ashby | Trojan found in Invoice_Oct.zip – quarantined |",
        "| 30/10 | 17:31 | FS01 | 4624 Logon (type 3) | dev.malik | From PLANNING-PC 192.168.1.21 |",
        "| 31/10 | 22:04 | Router | Connection allowed | – | Internet → port 3389 → 192.168.1.10 (FS01). 1,912 connections 22:04–02:46 from 214 different IP addresses |",
        "| 31/10 | 22:04 | FS01 | 4625 Failed logon (type 10) | administrator | 1,207 failed attempts 22:04–02:46 |",
        "| 31/10 | 22:05 | FS01 | 4625 Failed logon (type 10) | admin | 438 failed attempts 22:05–02:41 |",
        "| 31/10 | 23:50 | FS01 | 4625 Failed logon (type 10) | scanner | 266 failed attempts 23:50–02:46 |",
        "| 01/11 | 02:47 | FS01 | 4624 Logon (type 10) | scanner | From 185.62.57.140 |",
        "| 01/11 | 02:51 | FS01 | 4720 Account created | support2 | Created by scanner |",
        "| 01/11 | 02:51 | FS01 | 4732 Added to group | support2 | Group: Administrators |",
        "| 01/11 | 02:56 | FS01 | 4624 Logon (type 10) | support2 | From 185.62.57.140 |",
        "| 01/11 | 03:10 | FS01 | Defender | support2 | Real-time protection turned off |",
        "| 01/11 | 03:22 | FS01 | Process | support2 | vssadmin delete shadows /all |",
        "| 01/11 | 03:30 | Router | Upload | – | 192.168.1.10 → 185.62.57.140, 6.2 GB, 03:30–03:58 |",
        "| 01/11 | 04:05 | FS01 | Process | support2 | lockd.exe started from C:\\Users\\Public\\Music |",
        "| 01/11 | 04:06 | FS01 | 4672 Special logon | support2 | Admin rights used |",
        "| 01/11 | 06:12 | Router | Connection allowed | – | Internet → port 3389 → 192.168.1.10. Session from 185.62.57.140 still open |",
        "| 02/11 | 06:05 | FS01 | 4624 Logon (type 3) | dev.malik | From PLANNING-PC 192.168.1.21 |",
        "| 02/11 | 06:30 | FS01 | – | – | Log ends (power lost) |"
      ]
    },
    {
      n: 4, title: "Server, backup and remote access details", kind: "text",
      lines: [
        "## Server FS01",
        "FS01 runs Windows Server 2016 and was installed by NorthByte in 2019. It holds the shared drive, the route-planning database, the accounts system, and HR records including drivers' licence scans, medical declarations and bank details for payroll.",
        "Windows updates on FS01 are installed by NorthByte during their monthly visit. The last updates were installed on 6 October 2026.",
        "## Remote access",
        "In March 2020, so that Kim could do the accounts from home, NorthByte set up a port forwarding rule on the router: internet port 3389 to FS01. This lets anyone with a valid account connect to FS01 using Remote Desktop. Kim has worked in the office full-time since 2022, but the rule was never removed.",
        "There is no VPN and no multi-factor authentication. Windows is set to the default: accounts are never locked out after failed logons.",
        "## Service accounts",
        "The 'scanner' account was created in 2019 so that the office printer could save scanned documents to a folder on FS01. To make the setup work, it was added to the Administrators group. Its password, 'Scanner123', is written on a label on the printer and has never been changed. It is not used to log on by anyone.",
        "## Backups",
        "- Daily: at 23:00 the server copies all files to a 4 TB USB hard drive that stays plugged into FS01, shown as drive E:.",
        "- Weekly: every Sunday at 01:00 the server uploads a backup to SafeStore, a cloud backup service. On 1 November this backup failed because Defender had been switched off and the server was busy. The last good weekly backup was on Sunday 25 October.",
        "- 'Shadow copies' are earlier versions of files that Windows keeps on the server itself. They were deleted at 03:22.",
        "Nobody has ever tested restoring a full backup.",
        "Restoring from SafeStore took 25 hours because 380 GB had to be downloaded over the depot's broadband connection.",
        "## Ransom note (README_RESTORE.txt)",
        "'Your network has been encrypted by LOCKD. We have also copied your files to our servers, including HR and payroll. Pay 3 BTC within 72 hours or your files will be published. Do not contact the police. Do not turn off your computers or you will lose your files forever.'",
        "## After the incident",
        "NorthByte rebuilt FS01 from the SafeStore backup on 2–3 November. The router's port forwarding settings were not changed."
      ]
    },
    {
      n: 5, title: "Network diagram", kind: "diagram",
      lines: [
        "## RHL office network",
        "> Drawn by Luke Brennan, NorthByte Solutions, on Wednesday 4 November 2026, after the server was rebuilt.",
        "[[DIAGRAM]]",
        "## Notes on the network",
        "The router is supplied by the broadband provider and acts as the firewall. One port forwarding rule is set: internet port 3389 → 192.168.1.10 (FS01).",
        "All office PCs and the server are on one network (192.168.1.0/24). There are no VLANs.",
        "The office PCs run Windows 11 with Microsoft Defender. They each have a mapped drive to the shared folder on FS01.",
        "Drivers' tablets connect over 4G to a cloud service called RouteLink, which collects the routes that FS01 uploads each morning. The tablets do not connect to the office network.",
        "The office Wi-Fi (RHL-Office) uses WPA2. Its password is known to office staff and to some drivers, who use it in the canteen."
      ],
      diagram: {
        w: 900, h: 480,
        nodes: [
          { id: "internet", x: 450, y: 40, label: "Internet", sub: "", shape: "cloud" },
          { id: "router", x: 450, y: 145, label: "ISP router / firewall", sub: "Public IP 94.12.180.33 · LAN 192.168.1.1", note: "Port forward: internet :3389 → 192.168.1.10 (RDP)" },
          { id: "switch", x: 450, y: 255, label: "24-port switch", sub: "No VLANs" },
          { id: "fs01", x: 95, y: 385, label: "FS01 server", sub: "192.168.1.10 · Windows Server 2016 · USB backup drive E:" },
          { id: "pcs", x: 272, y: 385, label: "5 office PCs", sub: "192.168.1.21–25 · Windows 11" },
          { id: "printer", x: 450, y: 385, label: "Office printer", sub: "192.168.1.40 · Scan to FS01 ('scanner')" },
          { id: "ap", x: 628, y: 385, label: "Wi-Fi AP", sub: "RHL-Office · WPA2" },
          { id: "cam", x: 805, y: 385, label: "Gate camera NVR", sub: "192.168.1.60" }
        ],
        links: [["internet", "router"], ["router", "switch"], ["switch", "fs01"], ["switch", "pcs"], ["switch", "printer"], ["switch", "ap"], ["switch", "cam"]]
      }
    },
    {
      n: 6, title: "Cyber security document – incident management and backup policy", kind: "policy",
      lines: [
        "## Ridgeway Haulage Ltd – Incident management and backup policy",
        "Version 1.1. Approved by Gary Pike, January 2025.",
        "## Incident management team",
        "The CSIRT shall be the Office Manager (Team Leader), the Owner, and NorthByte Solutions.",
        "## Reporting",
        "- Any member of staff who sees a virus warning, a suspicious email or anything unusual on a computer must tell the Office Manager the same day.",
        "- The Office Manager must call NorthByte's emergency number (01632 960 744) for any incident that stops the business working. This number is answered 24 hours a day.",
        "## Responding to malware or ransomware",
        "- Disconnect the affected computer from the network by unplugging its network cable or turning off Wi-Fi. Do not switch it off, so that evidence in memory is not lost.",
        "- NorthByte will make a full copy (forensic image) of any affected server before it is cleaned or rebuilt.",
        "- Report ransomware to Action Fraud.",
        "- Do not pay a ransom without advice from NorthByte and the police.",
        "## Personal data",
        "- If personal data about staff or customers may have been accessed or copied, the Owner must decide within 72 hours whether to report it to the Information Commissioner's Office (ICO), and must tell the people affected if there is a high risk to them.",
        "## Backups",
        "- A daily backup of all server files must be kept on a drive that is disconnected from the server when not in use.",
        "- A weekly backup must be kept off site.",
        "- A test restore must be carried out every three months.",
        "## Remote access",
        "- Remote access to the server is only allowed through a method approved by NorthByte, and must be removed when it is no longer needed.",
        "- Every account with administrator rights must have a strong, unique password, and must be reviewed every six months.",
        "## After an incident",
        "- The CSIRT must write a report within one week saying how the incident happened and what will change, and NorthByte must confirm that the cause has been fixed.",
        "## Review",
        "This policy will be reviewed every year."
      ]
    }
  ],

  rounds: [
    {
      item: 1,
      clues: [
        { q: "Find the line where the server was wiped before it could be properly examined.", a: "At 13:00 on Monday Luke wiped the server", why: "Policy (item 6) says NorthByte must make a forensic image first. Wiping removed any chance of examining the attacker's files, the 'support2' profile or lockd.exe." },
        { q: "Find the line showing the attackers claim to have stolen data, not just locked it.", a: "copied to our servers", why: "That makes it a possible personal data breach (HR and payroll on FS01). Item 3's 6.2 GB upload supports the claim, so the ICO decision deadline applies." },
        { q: "Find the line showing an earlier warning was handled but not reported up.", a: "the accounts PC had quarantined a file called Invoice_Oct.zip", why: "Defender caught it. Policy says report virus warnings to the Office Manager the same day, and this was only found on Monday." },
        { q: "Find the line where the report's remedial actions miss the actual route in.", a: "All staff passwords were changed.", why: "Changing staff passwords doesn't touch the 'scanner' account or port 3389. Item 4 confirms the port forward wasn't changed, so the door is still open." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 1?",
          options: [
            "A first-hand report written by Sandra Kerr at 06:40 on Monday 2 November, as soon as Dev called her, so every event was recorded at the moment it happened and nothing is second-hand. Because it was written that early, before NorthByte arrived, it is an independent account that hasn't been influenced by anyone else's views of what happened.",
            "A written report by Sandra Kerr, Office Manager, at 16:00 on Thursday 5 November. Partly first-hand (her calls, arrival times, Gary's decision) and partly second-hand (what Dev did before she arrived, Luke's technical findings).",
            "A report produced by NorthByte Solutions after examining the forensic image of FS01, signed by Luke Brennan and checked against the SafeStore backup, the router configuration and the gate camera recordings for the weekend.",
            "A summary written by Gary Pike from the notes Sandra made, for the company's insurers, and checked by the police."],
          a: 1, why: "Who, when (Thursday 16:00), first-hand or second-hand. No forensic image was taken, and there's no police check in the evidence." },
        { field: "reliability", q: "How reliable is evidence item 1?",
          options: [
            "Fully reliable, because Sandra is the Office Manager and leads the CSIRT, and Gary, as owner, was also on the team, so the report's conclusion about the phishing email is the agreed finding of the business.",
            "Unreliable, because Sandra isn't an IT expert, so her timings, the list of actions taken, and what the ransom note said can't be used as evidence at all.",
            "Partly reliable. Her timings and the actions taken are likely accurate, and fit Dev's statement. But her conclusion rests on the phishing email and ignores the security log, which shows a remote login, and it leaves out the open port 3389.",
            "Highly reliable, because the ransom note's contents are confirmed by the photo Luke took and by Dev's phone photo. Two photos of the same note, taken by two different people, also confirm Sandra's timings, so the whole report, including its conclusion, can be relied on."],
          a: 2, why: "Separate facts (reliable) from conclusions (weak), and say exactly which evidence the conclusion ignores." },
        { field: "conclusion", q: "Which is the best 'Conclusions' entry for evidence item 1?",
          options: [
            "The report shows Craig Holt caused the incident, because he threatened the company when he was dismissed two weeks earlier, which is why he was reported to the police.",
            "The report shows the ransomware came from Kim's phishing email, because it was opened two days before the encryption and the antivirus may have missed part of it. The fact that Defender found a Trojan on the same PC is the strongest evidence of all, because it proves malware was already inside the network before the weekend, and so Kim's training was the right remedial action.",
            "The report shows the business recovered well: the server was rebuilt within 32 hours and passwords were changed, so the risk has been removed.",
            "The report confirms the encryption, the ransom claim of data theft and a lost week of data. It shows key procedure failures: power pulled, no forensic image, a late call to NorthByte. Its phishing conclusion isn't tested against the security log, and its remedial actions don't close the remote access route."],
          a: 3, why: "Say what it shows, what it gets wrong, and link it to other items (3 and 4)." }
      ]
    },
    {
      item: 2,
      clues: [
        { q: "Find the line where volatile evidence was lost.", a: "pulled the server's power cable out of the wall socket", why: "Policy says disconnect the network cable, don't switch off. Pulling the power destroyed memory (running processes, the attacker's session, possibly encryption keys) and cut the log short." },
        { q: "Find the line showing the attack may still have been running when Dev found it.", a: "black window with lines of text scrolling quickly", why: "Something was still running on the server at 06:30. The firewall log shows the attacker's RDP session was still open (item 3). Unplugging the network cable would have cut them off and kept the evidence." },
        { q: "Find the line that helps rule out a physical insider over the weekend.", a: "no one came in on Saturday or Sunday except the night security patrol", why: "Second-hand (from the yard manager) but checkable on the gate camera. It points away from someone physically at the server." },
        { q: "Find the line where a reporting rule was broken on Friday.", a: "so not to worry", why: "Policy says tell the Office Manager the same day about any virus warning. Kim and Dev decided not to. It turned out to be a red herring here, but the rule exists for a reason." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 2?",
          options: [
            "A first-hand written statement by Dev Malik, Transport Planner, at 11:30 on Monday 2 November, about five hours after he found the problem. It covers his own actions and observations, plus some second-hand information (from Kim and the yard manager).",
            "A statement recorded by the police on Monday afternoon, after RHL reported the ransomware to Action Fraud, which was then passed to Sandra for the CSIRT.",
            "A transcript of Dev's phone call with Sandra at 06:40, written up by Sandra from memory on Thursday when she wrote her report, and checked against her phone's call history.",
            "An automatic record from the planning PC showing everything Dev did that morning, including when he opened files, which programs he used and when he logged off, exported by Luke Brennan using NorthByte's monitoring software."],
          a: 0, why: "Who, when, first-hand, and where it relies on others. Nothing shows it was reported to Action Fraud at all." },
        { field: "detail", q: "Which detail from item 2, linked to another item, matters most?",
          options: [
            "Dev gave drivers their routes from memory, which shows the business carried on working, so the incident had only a small impact and isn't serious enough to report to anyone outside the company.",
            "The black window scrolling on the server at 06:30 fits item 3, where the attacker's RDP session from 185.62.57.140 was still open at 06:12. So the attacker may still have been connected when the power was pulled.",
            "Kim opened an attachment on Friday, which links to item 3's Defender entry and proves that the ransomware came from the email, because the timing is only two days before the encryption. It also explains why Dev was right not to tell anyone, since the antivirus had in fact dealt with the email, and the ransomware arrived another way.",
            "Dev unplugged the network cables from the office PCs, which proves the ransomware had spread to them, because otherwise he wouldn't have needed to do it."],
          a: 1, why: "Item 3 shows the Trojan was quarantined, and the encryption followed a remote logon, not activity on the accounts PC. Link the detail you choose to a specific row." },
        { field: "reliability", q: "How reliable is evidence item 2?",
          options: [
            "Unreliable, because Dev made a serious mistake by pulling the power, so his account of finding the problem and the times he gives can't be trusted.",
            "Fully reliable, because it was written on the same day by the person who found the problem, so everything in it, including what Kim and the yard manager said, can be treated as first-hand fact.",
            "Reliable for the times and what he did (it was written the same morning, and fits Sandra's report). The parts about Kim and the yard manager are second-hand and need checking against the Defender log and the gate camera.",
            "Unreliable, because he didn't read the text on the server screen, so his statement can't show what was happening on the server, and the whole statement should be left out. His photo of the ransom note also can't be used, because a photo taken on a personal phone is never accepted as evidence, so the statement adds nothing that Sandra's report doesn't already say."],
          a: 2, why: "Separate the first-hand parts from the second-hand ones, and say how to check the second-hand parts." }
      ]
    },
    {
      item: 3,
      clues: [
        { q: "Find the row showing the attacker got in.", a: "| 01/11 | 02:47 | FS01 | 4624 Logon (type 10) | scanner |", why: "A successful Remote Desktop logon (type 10) to the 'scanner' account from an internet IP, straight after hundreds of failed attempts. A brute-force attack." },
        { q: "Find the row showing the attacker gave themselves a way back in.", a: "Created by scanner", why: "A new account 'support2', added to Administrators four minutes after the break-in. Persistence. That's why rebuilding without checking accounts and closing the port matters." },
        { q: "Find the row that supports the ransom note's claim that data was stolen.", a: "6.2 GB, 03:30–03:58", why: "A large upload from FS01 to the attacker's IP before encryption started. So HR and payroll data was probably taken: an ICO decision is needed within 72 hours." },
        { q: "Find the row that shows the phishing email was NOT how the attackers got in.", a: "Trojan found in Invoice_Oct.zip – quarantined", why: "Defender quarantined it on Friday, and nothing from ACCOUNTS-PC follows. The attack came from outside, over RDP, 36 hours later." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 3?",
          options: [
            "Exported by NorthByte from a forensic image of FS01 taken on Monday morning, with a hash value recorded before and after, so the log can be shown to be complete and unchanged.",
            "Taken from the SafeStore cloud backup of 25 October, which includes a copy of the server's security log and the router's settings, so it covers the attack in full. Because the backup was made by SafeStore, a third party, it is independent of RHL and NorthByte, and its timestamps are guaranteed to be accurate.",
            "Two sources combined by Luke Brennan: the FS01 security log, copied onto a NorthByte USB stick at about 10:40 on Monday after the server was switched back on, and the router's firewall log, downloaded on Wednesday 4 November. No hash, and no record of who held the USB stick since.",
            "Downloaded by Dev Malik from the server at 06:15 on Monday, before he pulled the power, so it shows exactly what had happened up to the moment the problem was found, including every process running on the server at the time and the attacker's open RDP session."],
          a: 2, why: "Name both sources, who took each, when, and what's missing (hash, chain of custody). A table combined by hand is also a point about reliability." },
        { field: "reliability", q: "How reliable is evidence item 3?",
          options: [
            "Generally reliable: both logs are produced automatically by the systems, and they agree with each other (IP 185.62.57.140 appears in both). Limits: the attacker had admin rights and could have edited the server log. The log ends at 06:30 when the power was pulled. Luke combined the rows by hand. No hashes were recorded.",
            "Unreliable, because the server was infected with ransomware, which encrypts all files, so the security log must also be encrypted and the entries can't be real.",
            "Fully reliable and complete, because Windows records everything that happens on a server, including what was in the 6.2 GB upload and who was sitting at the attacker's computer. Because the two logs were combined by an IT professional, the combined table is more reliable than either log on its own.",
            "Unreliable, because it was copied after the server had been switched back on, and switching a server on deletes its security log, so the entries must have come from somewhere else."],
          a: 0, why: "Name the strengths (automatic, two sources that agree) and the specific limits." },
        { field: "conclusion", q: "Which conclusion does item 3 best support?",
          options: [
            "Kim's phishing email caused the incident, because the Trojan was found on Friday, and the ransomware lockd.exe was started from a public folder that any user could reach. The 214 different IP addresses show that the Trojan on Kim's PC was contacting many servers on the internet to download the ransomware, which it then copied onto FS01 using her mapped drive.",
            "Craig Holt caused the incident, because the attack started on the weekend after his dismissal, at a time when he knew the office would be empty and the server would be unattended.",
            "The incident was caused by a fault in Windows Defender, which turned itself off at 03:10 and let a virus that was already on the server start encrypting files.",
            "Attackers brute-forced the 'scanner' account over RDP (port 3389), created an admin account, turned off Defender, deleted shadow copies, uploaded 6.2 GB, then ran lockd.exe. The phishing Trojan was quarantined and played no part."],
          a: 3, why: "Use the sequence of rows. 214 different IP addresses guessing passwords is an automated attack, not one angry ex-driver." }
      ]
    },
    {
      item: 4,
      clues: [
        { q: "Find the line that explains why the open port should not have existed.", a: "Kim has worked in the office full-time since 2022, but the rule was never removed", why: "A remote access route left open two years after it was needed. Policy says remove remote access when it's no longer needed." },
        { q: "Find the line that explains why the attacker could keep guessing.", a: "accounts are never locked out after failed logons", why: "With no lockout, 266 guesses at 'scanner' are allowed. An account lockout policy or MFA would have stopped it." },
        { q: "Find the line that explains why the 'scanner' account was such a good target.", a: "it was added to the Administrators group", why: "A simple password, never changed, written on the printer, AND full admin rights. A printer only needs to write to one folder." },
        { q: "Find the line that explains why the daily backup was also lost.", a: "stays plugged into FS01, shown as drive E:", why: "A backup the server can see, ransomware can encrypt. Policy requires the daily backup drive to be disconnected when not in use." },
        { q: "Find the line showing the route in is STILL open after the rebuild.", a: "The router's port forwarding settings were not changed.", why: "The rebuilt server is reachable on 3389 exactly as before. The incident could happen again tonight." }
      ],
      mcq: [
        { field: "method", q: "Which is the best 'Method of acquiring the evidence' entry for evidence item 4?",
          options: [
            "Technical details apparently compiled by NorthByte from their own records of how the server, backups and remote access were set up, plus the text of the ransom note. The author, date and method aren't stated.",
            "A first-hand account by Kim Ashby of how she used Remote Desktop from home in 2020, written for the CSIRT on Wednesday 4 November.",
            "Information downloaded by Luke from the SafeStore cloud service, which keeps a record of every setting on the server and the router, including passwords and user accounts, so it is a complete and independent copy.",
            "A forensic report from Action Fraud, produced after RHL reported the ransomware, that explains how LOCKD attacks work."],
          a: 0, why: "Say what you can infer and what isn't stated. Nothing shows a report to Action Fraud was ever made." },
        { field: "detail", q: "Which detail from item 4 changes the investigation most?",
          options: [
            "FS01 runs Windows Server 2016, which proves that the attacker used a Windows vulnerability to get in, because the last updates were installed on 6 October, almost four weeks before the attack. The four-week gap between updates is long enough for a criminal group to find and use a new vulnerability, which is exactly how LOCKD attacks usually work according to the news stories Gary found.",
            "The ransom note says 'do not turn off your computers', which proves Dev was right to pull the power, because criminals always tell victims to do the opposite of what's safe.",
            "Port 3389 is forwarded to FS01 with no VPN, MFA or lockout, and 'scanner' is an admin account with a weak, never-changed password. That explains item 3's brute-force success at 02:47 as the route in.",
            "The drivers' tablets connect over 4G to RouteLink, which shows that the attack came through one of the tablets, because they are outside the office network."],
          a: 2, why: "Match the detail to the log. The log shows a successful password logon, not an exploit, and the tablets aren't on the network." },
        { field: "conclusion", q: "Which 'Conclusions' entry for item 4 is strongest?",
          options: [
            "Item 4 shows the incident was NorthByte's fault, because they set up the port forward and the scanner account, so RHL can claim compensation and doesn't need to change anything itself.",
            "Item 4 shows the most likely route (open RDP, an admin service account with a weak password, no lockout or MFA), and why recovery was so slow (USB backup always connected, cloud backup failed, restore never tested). It shows HR data was on FS01, so a data breach is likely. And the route is still open.",
            "Item 4 shows the ransom should be paid, because the note says the files will be published, and HR data such as bank details is very sensitive.",
            "Item 4 shows the incident is over, because the server was rebuilt from a backup, and a rebuilt server can't contain any malware or attacker accounts. Rebuilding from a backup taken before the attack removes everything the attacker added, including the support2 account and any other way back in that they may have set up."],
          a: 1, why: "Link item 4 to items 1 and 3, and point out what's still unresolved." }
      ]
    },
    {
      item: 5,
      clues: [
        { q: "Find the line on the network page that confirms the route in.", a: "One port forwarding rule is set", why: "The diagram notes match items 3 and 4: internet 3389 to FS01. Drawn after the rebuild, so the rule is still there." },
        { q: "Find the line showing a second weakness that could let an outsider onto the network.", a: "known to office staff and to some drivers, who use it in the canteen", why: "A shared WPA2 password on a flat network with the server. It wasn't used here, but it's a risk to raise in Activity 5." },
        { q: "Find the line that rules out the drivers' tablets as the way in.", a: "The tablets do not connect to the office network", why: "The tablets use 4G to a cloud service, so they can't explain a logon to FS01 over RDP." }
      ],
      mcq: [
        { field: "reliability", q: "How reliable is the network diagram?",
          options: [
            "Unreliable, because it was drawn by NorthByte, who set up the port forward, so they would have a reason to leave it off the diagram, and nothing in it can be trusted.",
            "Fully reliable, because it shows the network exactly as it was at 02:47 on 1 November, including the attacker's computer and the route their connection took through the router.",
            "Unreliable, because it was drawn after the server was rebuilt, so it shows a different network from the one that was attacked and can't be used. The firewall log was also downloaded after the rebuild, so neither the diagram nor the log shows what the network was like on 1 November.",
            "Fairly reliable: drawn by the IT company that runs the network, two days after the incident. It matches the firewall log and item 4. But it was drawn after the rebuild, by hand rather than from a scan, and it shows the current state, which happens to be the same for the router."],
          a: 3, why: "Say who drew it, when and how, and check it against other items." },
        { field: "conclusion", q: "Which conclusion does item 5 support?",
          options: [
            "The internet route (port 3389 to FS01) is still in place after the rebuild. The flat network means anyone with the canteen Wi-Fi password could also reach the server. The tablets are ruled out.",
            "The gate camera NVR was the way in, because it's connected to the same switch as FS01 and cameras are often hacked, which would let an attacker reach the server.",
            "The office printer was hacked first, because it's on the same network and uses the 'scanner' account, so the attacker must have been inside the building.",
            "The network is secure now, because it has a firewall and WPA2, and the server has been rebuilt, so no further changes are needed. The rebuild also replaced the router's settings with fresh ones, which removed the port forward that was there before."],
          a: 0, why: "The printer only stores the password. The logon came from an internet IP, not from the printer's 192.168.1.40." }
      ]
    }
  ],

  alternatives: [
    { cause: "Kim's phishing email (Invoice_Oct.zip)", verdict: "no",
      for: "It was opened two days before the attack, and it contained a Trojan.",
      against: "Defender quarantined it on 30/10 (item 3), and nothing follows from ACCOUNTS-PC. The attack starts with a remote logon from 185.62.57.140 to FS01, not from Kim's PC." },
    { cause: "Craig Holt, the dismissed driver", verdict: "no",
      for: "He made a threat when he left two weeks earlier. Drivers may know the canteen Wi-Fi password.",
      against: "Drivers have no server accounts. The attack came from an internet IP after 1,900+ guesses from 214 IPs, which is an automated attack. The gate camera shows nobody on site. Reporting him to the police without evidence is a problem in itself." },
    { cause: "A Windows vulnerability on FS01", verdict: "no",
      for: "Windows Server 2016, updated monthly, last on 6 October.",
      against: "The log shows a normal successful password logon (4624, type 10), not an exploit. The attacker didn't need a vulnerability." },
    { cause: "Brute-force over RDP against the 'scanner' account", verdict: "yes",
      for: "Port 3389 forwarded with no VPN, MFA or lockout. 266 failed attempts on 'scanner', then success at 02:47. Admin rights, so the attacker could create support2, turn off Defender, delete shadow copies, upload 6.2 GB and run lockd.exe.",
      against: "The server log could have been altered by someone with admin rights, and the forensic image was never taken, so the full picture can't be confirmed." },
    { cause: "Someone on the canteen Wi-Fi", verdict: "no",
      for: "The flat network, a shared password known to drivers, and the server on the same network.",
      against: "The logon source was 185.62.57.140, an internet address, not 192.168.1.x. It's a weakness to fix, but not the route used." }
  ],
  overall: {
    q: "Which overall conclusion would reach Band 4 for Activity 4?",
    options: [
      "The most probable cause is the phishing email opened by Kim on Friday 30 October. Defender found a Trojan in it, and Trojans often download ransomware later. The attackers then used the Trojan's access to encrypt the server. Craig Holt can't be ruled out, because he made a threat. Training Kim and changing passwords should prevent a repeat.",
      "The most probable cause is a brute-force attack on the 'scanner' admin account over Remote Desktop, through the port 3389 forward that should have been removed in 2022 (items 3, 4, 5). It was followed by an admin account, Defender off, shadow copies deleted, 6.2 GB uploaded, then encryption. The phishing Trojan was quarantined with no follow-up. Craig Holt and the canteen Wi-Fi are ruled out by the internet source IP. Limits: no forensic image, and a log that could have been edited.",
      "The most probable cause is Craig Holt, who threatened the company when he was dismissed and knew the office would be empty at the weekend. He could have used the canteen Wi-Fi password, which drivers know, to reach the server, and then used the scanner password from the printer label. The police should investigate him, and the Wi-Fi password should be changed.",
      "The most probable cause is a Windows vulnerability on FS01, because it runs Windows Server 2016, which is old, and the last updates were nearly four weeks before the attack. The attacker used the vulnerability to get admin rights. The server has now been rebuilt with the latest updates, so the problem is solved and no further action is needed."
    ],
    a: 1,
    why: "Band 4: one supported chain, each alternative dealt with using specific evidence, and the limits stated."
  },

  breaches: [
    { did: "Dev pulled the server's power cable to stop the ransomware spreading.", rule: "Do not switch it off, so that evidence in memory is not lost.", area: "adherence" },
    { did: "NorthByte wiped and rebuilt FS01 without making a full copy first.", rule: "NorthByte will make a full copy (forensic image) of any affected server before it is cleaned or rebuilt.", area: "adherence" },
    { did: "Sandra left a message on NorthByte's office line at 07:15 and waited until 09:10.", rule: "This number is answered 24 hours a day.", area: "adherence" },
    { did: "Kim's virus warning on Friday wasn't reported to the Office Manager.", rule: "must tell the Office Manager the same day", area: "adherence" },
    { did: "The daily backup drive stayed plugged into FS01 and was encrypted too.", rule: "A daily backup of all server files must be kept on a drive that is disconnected from the server when not in use.", area: "procedure" },
    { did: "The port 3389 forward set up in 2020 was still there in 2026.", rule: "must be removed when it is no longer needed.", area: "procedure" },
    { did: "No test restore had ever been done.", rule: "A test restore must be carried out every three months.", area: "procedure" },
    { did: "The 'scanner' admin account still had 'Scanner123', unchanged since 2019.", rule: "Every account with administrator rights must have a strong, unique password", area: "procedure" }
  ],
  areas: [
    { key: "adherence", name: "Adherence to forensic procedures", q: "Which improvement best addresses how staff FOLLOWED procedure in this incident?",
      options: [
        "Train office staff in exactly what to do when ransomware is found: unplug the network cable (never the power), call NorthByte's 24-hour number, and touch nothing else. Put a laminated card in the server cupboard. NorthByte must image the server before any rebuild. Here, that would have kept memory and the attacker's session, and a disk to examine.",
        "Buy cyber insurance, so that if ransomware happens again the insurance company will pay for the investigation and the recovery, and staff won't need to follow a procedure themselves.",
        "Tell Dev that he should not have pulled the power, and give him a written warning, so that other staff learn from his mistake and are more careful next time something goes wrong with the server.",
        "Ask NorthByte to rebuild the server faster next time, so that the business is back working within a few hours instead of 32 hours, which would reduce the number of late deliveries and customer complaints, because getting the trucks moving again is what matters most to the customers."],
      a: 0, why: "Specific steps, linked to the exact failures, and making it easy to do the right thing under pressure. Blaming one person doesn't fix the procedure." },
    { key: "procedure", name: "Forensic procedure and protection measures", q: "Which set of improvements is strongest for this incident?",
      options: [
        "Install a better antivirus product on the office PCs and give every member of staff phishing awareness training, because Kim's email shows that staff can't recognise a phishing attack.",
        "Remove the port 3389 forward now. If remote access is needed, use a VPN with MFA. Take 'scanner' out of Administrators and give it a long unique password. Turn on account lockout. Keep the daily backup on a drive that's disconnected after each run, and test a restore every quarter. Together these close the route, limit the damage, and make recovery quicker.",
        "Replace the server with a brand-new one running the latest version of Windows Server, so that it has no vulnerabilities, and keep everything else the same.",
        "Ban the use of USB drives in the office, so that ransomware can't be brought in on a memory stick, and make all backups go to the cloud only."],
      a: 1, why: "Fix the route (RDP, the account), the damage (admin rights) and the recovery (backups). Phishing training is fine, but it wasn't the cause here." },
    { key: "documentation", name: "Security documentation", q: "Which documentation change would most help prevent a repeat?",
      options: [
        "Add a section stating that ransoms must always be paid quickly if the business stops working, to reduce downtime for drivers and customers. Paying quickly also keeps the ransom lower, because LOCKD attackers often raise the price after 72 hours, which the ransom note mentions.",
        "Remove the backup section from the policy, because the cloud backup worked in the end, so there's no need for a separate rule about the daily drive.",
        "Add a remote access and account register listing every port forward and every account with admin rights, its owner and when it was last reviewed (every three months). Add the 24-hour NorthByte number and a step-by-step ransomware card. Add an ICO decision record for data theft.",
        "Make the policy apply only to office staff, so drivers don't need to follow it, because they don't use the server."],
      a: 2, why: "The policy already said to remove remote access, but there was no register or review, so nobody noticed. Documentation needs records and owners." }
  ],

  write4: {
    item: 3,
    prompt: "Write the full Activity 4 template entry for evidence item 3 (the server security log and firewall log). Use all four headings.",
    model: [
      "Method of acquiring the evidence: Two sources, combined into one table by Luke Brennan of NorthByte. The FS01 Windows security log was copied onto a NorthByte USB stick at about 10:40 on Monday 2 November, after the server had been switched back on, off the network. The router's firewall log was downloaded from its admin page on Wednesday 4 November at 15:00. No hash values or chain of custody record. The server was wiped at 13:00 on Monday, so the USB copy is the only copy of the server log.",
      "Evidence detail: From 22:04 on 31 October the router allowed 1,912 RDP connections on port 3389 to FS01 from 214 IPs. There were 1,207 failed logons for 'administrator', 438 for 'admin' and 266 for 'scanner'. At 02:47 on 1 November 'scanner' logged on by RDP (type 10) from 185.62.57.140. At 02:51 'support2' was created and added to Administrators. At 03:10 Defender was switched off. At 03:22 shadow copies were deleted. From 03:30 to 03:58, 6.2 GB was uploaded to 185.62.57.140. At 04:05 lockd.exe was started. The session was still open at 06:12 on 2 November. The Invoice_Oct.zip Trojan was quarantined on 30 October, with no further activity from ACCOUNTS-PC.",
      "Evidence reliability: Generally high. Both logs are automatic, and they agree independently on the attacker's IP. Limits: an attacker with admin rights could have edited the server log. It ends at 06:30, when the power was pulled. It was combined by hand. No hash or custody record, and the original server no longer exists.",
      "Conclusions: The attack was a brute-force guess of the 'scanner' admin account over Remote Desktop, followed by persistence (support2), disabling defences, likely data theft, then encryption. That disproves the phishing theory. The upload supports the ransom note's claim, so personal data was probably taken."
    ],
    checks: [
      "I said WHO obtained each log, WHEN, HOW, and the state of the server",
      "I said what was NOT done (no image, no hash, custody)",
      "I quoted times, event codes, accounts and the IP",
      "I explained the attack sequence in order",
      "I used the log to rule out the phishing email",
      "I gave reliability strengths AND limits",
      "My conclusion links the upload to a personal data breach"
    ]
  },
  write5: {
    prompt: "Write one Activity 5 section: 'Adherence to forensic procedures'. Give at least three weaknesses, each with an improvement and how it prevents a repeat.",
    model: [
      "Power pulled: Dev pulled the server's power at 06:30, but the policy says to disconnect the network and not to switch off. That lost the contents of memory, including the attacker's live session (still open at 06:12 according to the firewall log), and ended the log. Improvement: a laminated 'ransomware card' in the server cupboard and at every PC: 1. unplug the network cable, 2. don't switch off, 3. call NorthByte 24/7, 4. tell the Office Manager. Practise it once a year. Staff then do the right thing without needing to remember the policy.",
      "No forensic image: NorthByte wiped FS01 at 13:00 on Monday without imaging it, against the policy. The attacker's files, the support2 account and lockd.exe can never now be examined. Improvement: NorthByte must image the disk (and record a hash) before any rebuild, written into their contract, with a spare disk kept for it. This keeps evidence for the police, the ICO and insurers.",
      "Late escalation: Sandra rang NorthByte's office line and waited almost two hours, although the policy gives a 24-hour emergency number. Improvement: put the emergency number on the card and in staff phones, and make 'call the emergency number' the first step. NorthByte could then have advised by phone before 07:00, before anything was switched off.",
      "Unreported warning and data theft: Kim's virus warning on Friday wasn't reported, and the possible theft of HR data wasn't treated as a personal data breach. No ICO decision was recorded and Action Fraud wasn't told. Improvement: a same-day report form for any warning, and an incident checklist that includes the ICO decision within 72 hours and the Action Fraud report. That protects staff whose bank details may have been taken, and meets RHL's legal duty."
    ],
    checks: [
      "Each weakness is specific to THIS incident",
      "Each weakness links to the policy, or a gap in it",
      "Each improvement says exactly what to do",
      "Each improvement explains HOW it prevents a repeat",
      "I covered volatile evidence (power vs network cable)",
      "I covered imaging before rebuild",
      "I covered the legal duties (ICO, Action Fraud)"
    ]
  }
});
