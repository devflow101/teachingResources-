/* Incident Room – Case 3: Castlegate Community Theatre. Original scenario at Pearson Unit 11 Part B difficulty. Not Pearson material. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "cct",
  title: "Castlegate Community Theatre",
  short: "CCT",
  incident: "20261021-01",
  tagline: "38 customers had their cards used by fraudsters. Every one of them had bought a theatre ticket.",
  intro: ["&gt; CASTLEGATE COMMUNITY THEATRE // HOLMBRIDGE", "&gt; FRI 02 OCT 2026 · 23:44 · checkout.js · <span class='red'>MODIFIED</span>", "&gt; WED 21 OCT · PAYRIVER · <span class='red'>38 CARDS · COMMON POINT OF PURCHASE</span>"],

  brief: [
    "## Set task brief",
    "Castlegate Community Theatre (CCT) is a registered charity in the market town of Holmbridge. It runs a 220-seat theatre, a small studio and a café bar. It has five paid staff and about 40 volunteers.",
    "Most tickets are sold through the theatre's website. Customers choose seats and pay by card on the website's checkout page. Customers can also book by phone or at the box office, where a volunteer types the customer's card details into the same checkout page.",
    "The website is built with PageCraft, a content management system (CMS), and is hosted by SiteNest, a web hosting company. Ticket sales use QuickTix, a PageCraft plugin, which sends card payments to PayRiver, the theatre's payment provider.",
    "## Client brief",
    "You advised CCT's trustees on cyber security last year, before the new website was launched. The Chair of Trustees, Margaret Hale, has asked you to review the investigation of a cyber security incident.",
    "On Wednesday 21 October 2026 PayRiver told CCT that 38 payment cards used fraudulently had all been used to buy tickets from CCT in October. PayRiver suspended card payments on the website the next morning.",
    "CCT's General Manager led an investigation. The trustees want to understand what happened and what must change before card payments can restart.",
    "## Evidence items from the security incident at CCT",
    "Evidence items include:",
    "- 1. General Manager's report",
    "- 2. Volunteer web lead's statement",
    "- 3. SiteNest hosting logs (extract)",
    "- 4. Website, payment and backup details",
    "- 5. Network diagram",
    "- 6. Cyber security document – incident and card payment policy"
  ],

  evidence: [
    {
      n: 1, title: "General Manager's report", kind: "text",
      lines: [
        "## Cyber security incident report. Incident number 20261021-01",
        "Monday 26 October 2026, 11:00. Tom Ashworth, General Manager, Castlegate Community Theatre.",
        "## Team members",
        "Tom Ashworth: General Manager (Team Leader)",
        "Priya Nair: Box Office Manager",
        "Ellie Park: volunteer web lead",
        "## Situation",
        "At 15:10 on Wednesday 21 October I received an email from PayRiver's fraud team. It said that card issuers had reported 38 cards used fraudulently in the last two weeks, and that every one of them had been used to buy tickets from CCT between 3 and 19 October. PayRiver called this a 'common point of purchase' alert.",
        "PayRiver asked us to check our website for 'unauthorised changes to the payment page' and to reply within 24 hours.",
        "I phoned Ellie Park, who looks after the website as a volunteer. She is a computing student at Holmbridge College and was in a lecture until 16:00.",
        "In the meantime, Priya and I looked at the box office. Phone bookings are taken by volunteers, who type the card number into the checkout page while the customer is on the phone. We wondered whether a volunteer had been writing card numbers down.",
        "Priya checked the list of the 38 cards against the box office booking records. Six were phone or box office bookings. The other 32 were bought online by customers on their own devices.",
        "The earliest fraudulent use PayRiver mentioned was a card used on 3 October, the morning after it was used to buy two tickets for 'Cinderella'.",
        "## The investigation",
        "Ellie arrived at 17:00. She looked at the website and said everything looked normal. She thought the safest thing was to put the website back to how it was before any problem, so at 18:00 she restored the whole site from the most recent SiteNest backup. The site was back online at 19:30 and we carried on selling tickets that evening.",
        "I replied to PayRiver at 20:15 to say we had found no problems and had restored the site from a backup as a precaution.",
        "I didn't want to worry the trustees before we knew what had happened, so I told Margaret Hale, Chair of Trustees, at the trustees' meeting on Monday 26 October.",
        "On Friday 23 October a PCI forensic investigator from PayRiver phoned. She asked us not to change anything else on the website and to send her a copy of all website files. Ellie sent her a download of the site that afternoon.",
        "At 09:05 on Thursday 22 October PayRiver suspended card payments on our website. Their email said their scan of our checkout page 'still shows a script loading from an unrecognised domain'. They said a PCI forensic investigator would contact us.",
        "Ellie downloaded the hosting logs from the SiteNest control panel at 11:30 on Thursday (see evidence item 3) and wrote a statement (see evidence item 2).",
        "## Possible causes considered",
        "1. A breach at PayRiver. PayRiver is a large company and it seemed possible that they had been hacked rather than us.",
        "2. A dishonest volunteer copying card numbers from phone bookings.",
        "3. Malware on one of the box office PCs, which are used for phone bookings.",
        "## Remedial action",
        "- Ellie changed the password of the 'boxoffice' admin account on PageCraft.",
        "- Ellie ran a virus scan on both box office PCs. Nothing was found.",
        "- Phone bookings are now taken on paper and card payments are taken on the card machine.",
        "## Conclusions",
        "As the website was restored from a clean backup, we believe it is now safe. The cause is not clear, but PayRiver should check its own systems. We have asked PayRiver to restart card payments so that we can sell tickets for the Christmas show, which opens on 4 December."
      ]
    },
    {
      n: 2, title: "Volunteer web lead's statement", kind: "text",
      lines: [
        "## Statement by Ellie Park, volunteer web lead",
        "Written on Thursday 22 October 2026 at 14:00.",
        "I have been the volunteer web lead since the new website launched in March 2026. I built the site with PageCraft and the QuickTix plugin. I spend about three hours a week on it, mostly updating show pages.",
        "There are two admin accounts on PageCraft: 'ellie', which I use, and 'boxoffice', which the box office volunteers use to check bookings and print reports. The 'boxoffice' password is written in the box office volunteers' handbook. Three volunteers and Priya know it.",
        "My own password for 'ellie' is long and I only use it for this website. I log in from my home broadband or, if I'm out, from my phone.",
        "PageCraft shows a message on the dashboard when updates are available. Since about the middle of September it has said '3 updates available: QuickTix 3.4, PageCraft core 6.1.2, Theme 2.0.5'. I was waiting until after the autumn season to update, because the last time I updated a plugin, the seat map stopped working for a day.",
        "On Monday 5 October Priya forwarded me an email from a customer. The customer said that the checkout page 'took ages to load and showed two card boxes for a second, then one disappeared'. I tried it on my phone and it worked normally, so I told Priya it was probably the customer's internet connection.",
        "On Wednesday 21 October I looked at the checkout page on my laptop and it looked normal. I didn't look at the page code or the hosting logs because I thought restoring from a backup would fix anything that was wrong.",
        "I didn't try a test payment, because I didn't want to put my own card through if something was wrong.",
        "At 18:00 I used 'Restore latest backup' in the SiteNest control panel. The latest backup was from 02:00 that morning. It took about 90 minutes.",
        "On Thursday morning, after PayRiver's email, I looked at the code of the checkout page. In the file checkout.js, I found an extra line at the very top that I didn't write: it loads a script from https://cdn-quicktix-assets.com/v3/analytics.js. The real QuickTix files come from assets.quicktix.co.uk. I deleted the line at 10:40.",
        "I then downloaded the hosting logs. I didn't save a copy of checkout.js before I deleted the line.",
        "I'm worried that the restore didn't fix it. I thought the backup would be from before the problem started."
      ]
    },
    {
      n: 3, title: "SiteNest hosting logs (extract)", kind: "table",
      lines: [
        "## SiteNest control panel – combined access and file change log for castlegatetheatre.org.uk",
        "Downloaded by Ellie Park on Thursday 22 October 2026 at 11:30, from the SiteNest control panel, as a CSV file. SiteNest keeps logs for 60 days. Times are UK local time.",
        "> 'Login' rows come from the PageCraft admin page. 'File' rows are created whenever a file on the website changes. 'Request' rows are requests to the website that SiteNest's firewall flagged as unusual. A user of '(none)' means no one was logged in.",
        "| Date | Time | Type | User | Detail | IP address |",
        "| 28/09 | 04:17 | Request | (none) | GET /plugins/quicktix/readme.txt – plugin version shown: 3.2 | 193.42.118.54 |",
        "| 28/09 | 04:17 | Request | (none) | GET /plugins/quicktix/upload.php – page exists | 193.42.118.54 |",
        "| 30/09 | 09:58 | Login | boxoffice | Login success | 151.224.6.88 |",
        "| 01/10 | 19:12 | Login | ellie | Login success | 86.143.20.7 |",
        "| 01/10 | 19:30 | File | ellie | /shows/cinderella.html edited | 86.143.20.7 |",
        "| 02/10 | 10:05 | Login | boxoffice | Login success | 151.224.6.88 |",
        "| 02/10 | 23:31 | Login | boxoffice | Login failed (wrong password) | 193.42.118.54 |",
        "| 02/10 | 23:32 | Login | boxoffice | Login failed (wrong password) | 193.42.118.54 |",
        "| 02/10 | 23:32 | Login | boxoffice | Login failed (wrong password) | 193.42.118.54 |",
        "| 02/10 | 23:34 | Login | ellie | Login failed (wrong password) | 193.42.118.54 |",
        "| 02/10 | 23:41 | Request | (none) | POST /plugins/quicktix/upload.php – file uploaded: img_7731.php | 193.42.118.54 |",
        "| 02/10 | 23:43 | Request | (none) | GET /uploads/img_7731.php | 193.42.118.54 |",
        "| 02/10 | 23:44 | File | (none) | /plugins/quicktix/js/checkout.js modified | 193.42.118.54 |",
        "| 02/10 | 23:46 | File | (none) | /uploads/img_7731.php deleted | 193.42.118.54 |",
        "| 03/10 | 10:02 | Login | boxoffice | Login success | 151.224.6.88 |",
        "| 06/10 | 18:40 | Login | ellie | Login success | 86.143.20.7 |",
        "| 06/10 | 18:52 | File | ellie | /shows/blithe-spirit.html edited | 86.143.20.7 |",
        "| 09/10 | 10:01 | Login | boxoffice | Login success | 151.224.6.88 |",
        "| 14/10 | 20:15 | Login | ellie | Login success | 82.132.240.15 |",
        "| 14/10 | 20:21 | File | ellie | /shows/christmas-panto.html created | 82.132.240.15 |",
        "| 12/10 | 10:00 | Login | boxoffice | Login success | 151.224.6.88 |",
        "| 19/10 | 10:04 | Login | boxoffice | Login success | 151.224.6.88 |",
        "| 21/10 | 02:00 | File | (system) | Nightly backup created | – |",
        "| 21/10 | 17:20 | Login | ellie | Login success | 82.132.240.15 |",
        "| 21/10 | 18:00 | File | (system) | Restore from backup 21/10 02:00 started | 82.132.240.15 |",
        "| 21/10 | 19:31 | File | (system) | Restore complete | – |",
        "| 22/10 | 10:31 | Login | ellie | Login success | 82.132.240.15 |",
        "| 22/10 | 10:40 | File | ellie | /plugins/quicktix/js/checkout.js modified | 82.132.240.15 |",
        "| 22/10 | 10:52 | Login | ellie | Password changed: boxoffice | 82.132.240.15 |"
      ]
    },
    {
      n: 4, title: "Website, payment and backup details", kind: "text",
      lines: [
        "## How a card payment works",
        "The customer types their card number, expiry date and security code into the checkout page on castlegatetheatre.org.uk. The QuickTix plugin sends the details to PayRiver, which takes the payment. CCT never stores card numbers.",
        "Because the card details are typed into a page on CCT's own website, PayRiver's merchant agreement says CCT is responsible for keeping the checkout page secure, under the Payment Card Industry Data Security Standard (PCI DSS).",
        "## QuickTix security notice QT-2026-07 (published 9 September 2026)",
        "'A vulnerability in QuickTix 3.0 to 3.3 allows anyone to upload files to a website through upload.php without logging in. An attacker can use this to run their own code and change website files. Please update to QuickTix 3.4 immediately.'",
        "CCT's website was running QuickTix 3.2 on 21 October.",
        "## Card payments in October",
        "PayRiver's records show that 412 card payments were taken through the checkout page between 3 October and 09:05 on 22 October. PayRiver only knows about the 38 cards because their banks have already reported fraud on them. The other customers may not have noticed yet.",
        "PayRiver has told CCT that card payments will only restart after the forensic investigator confirms the website is clean, and CCT has completed a PCI DSS self-assessment.",
        "## Backups",
        "SiteNest makes a backup of the whole website every night at 02:00. Backups are kept for 7 days, then deleted. Restoring a backup replaces every file on the website with the copy in the backup.",
        "## Admin accounts",
        "PageCraft does not have multi-factor authentication switched on. There is no limit on failed login attempts.",
        "The 'boxoffice' password was 'Castlegate2019!' from March 2026 until 22 October.",
        "## Box office",
        "Two box office PCs (Windows 10) are used for phone and in-person bookings. Volunteers open the website's checkout page in a browser and type in the customer's card details. A card machine is also kept in the box office for in-person sales, but most volunteers prefer to use the website.",
        "## The other domain",
        "PixelPress, a web company that one of the trustees contacted on 23 October, found that cdn-quicktix-assets.com was registered on 28 September 2026 by an unknown person, using a privacy service. It is not owned by QuickTix."
      ]
    },
    {
      n: 5, title: "Network diagram", kind: "diagram",
      lines: [
        "## CCT network diagram",
        "> Drawn by Ellie Park on Friday 23 October 2026.",
        "[[DIAGRAM]]",
        "## Notes on the network",
        "The theatre's broadband router acts as the firewall. No ports are forwarded.",
        "The website is NOT on the theatre network. It is hosted by SiteNest in a data centre, and is managed over the internet from any web browser using the PageCraft admin page.",
        "The box office PCs and the office PC share one switch with the café bar till and the lighting desk. There are no VLANs.",
        "Staff Wi-Fi (CCT-Staff) uses WPA2. Public Wi-Fi (CCT-Guest) is separate from the staff network.",
        "The theatre's public IP address is 151.224.6.88. Ellie's home broadband address is 86.143.20.7. 82.132.240.15 is Ellie's phone (mobile data)."
      ],
      diagram: {
        w: 900, h: 480,
        nodes: [
          { id: "internet", x: 450, y: 40, label: "Internet", sub: "", shape: "cloud" },
          { id: "router", x: 450, y: 145, label: "Broadband router / firewall", sub: "Public IP 151.224.6.88 · No port forwarding", note: "Website hosted off-site at SiteNest" },
          { id: "switch", x: 450, y: 255, label: "Switch", sub: "No VLANs" },
          { id: "bo1", x: 95, y: 385, label: "Box office PC 1", sub: "Windows 10" },
          { id: "bo2", x: 272, y: 385, label: "Box office PC 2", sub: "Windows 10" },
          { id: "office", x: 450, y: 385, label: "Office PC", sub: "Windows 11" },
          { id: "till", x: 628, y: 385, label: "Café bar till", sub: "Card machine on 4G" },
          { id: "ap", x: 805, y: 385, label: "Wi-Fi AP", sub: "CCT-Staff (WPA2) · CCT-Guest (separate)" }
        ],
        links: [["internet", "router"], ["router", "switch"], ["switch", "bo1"], ["switch", "bo2"], ["switch", "office"], ["switch", "till"], ["switch", "ap"]]
      }
    },
    {
      n: 6, title: "Cyber security document – incident and card payment policy", kind: "policy",
      lines: [
        "## Castlegate Community Theatre – Incident and card payment security policy",
        "Version 1.0. Approved by the Board of Trustees, February 2026.",
        "## Incident management team",
        "The Computer Security Incident Response Team (CSIRT) shall be the General Manager (Team Leader), the Box Office Manager and the volunteer web lead.",
        "The Chair of Trustees must be told the same day about any incident involving customer data or card payments.",
        "## Website and card payment security",
        "- Updates to the website software and plugins must be installed within 14 days of being released.",
        "- Each person who manages the website must have their own admin account. Admin accounts must not be shared.",
        "- Card details must only be entered into the checkout page by the customer, or by staff using the card machine.",
        "- Every volunteer who handles bookings must complete card security training before their first shift.",
        "- The website must be backed up regularly, and backups must be checked to make sure they can be restored.",
        "## Suspected compromise of card data",
        "- Tell PayRiver immediately and follow their instructions.",
        "- Take the checkout page offline until the cause is found.",
        "- Do not change, delete or restore website files until PayRiver or its forensic investigator agrees. Take a copy of all website files and logs first.",
        "## Personal data breaches",
        "- The General Manager and Chair of Trustees must decide within 72 hours whether to report the breach to the Information Commissioner's Office (ICO).",
        "- Customers whose card details may have been taken must be told without undue delay, so they can contact their bank.",
        "## After an incident",
        "The CSIRT must write a report for the trustees, including what caused the incident and what will be changed.",
        "This policy will be reviewed every year."
      ]
    }
  ],

  rounds: [
    {
      item: 1,
      clues: [
        { q: "Find the line where the website files (the main evidence) were overwritten.", a: "she restored the whole site from the most recent SiteNest backup", why: "A restore replaces every file. It wiped any record of the site's state before the restore, and the policy says don't change or restore files until PayRiver agrees." },
        { q: "Find the line that weakens the 'dishonest volunteer' theory.", a: "The other 32 were bought online by customers on their own devices", why: "Volunteers never saw the 32 online customers' card details. So a volunteer copying phone bookings can explain at most 6 of the 38 cards." },
        { q: "Find the line showing the site carried on taking cards while it was still compromised.", a: "we carried on selling tickets that evening", why: "Policy says take the checkout page offline. Instead, sales continued on a site that, as PayRiver found the next morning, was still loading the malicious script." },
        { q: "Find the line where an outside expert contradicts the team's belief that the site was clean.", a: "still shows a script loading from an unrecognised domain", why: "PayRiver's scan after the restore found the script was still there. The 'clean backup' wasn't clean." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 1?",
          options: [
            "A first-hand report written by Tom Ashworth on Wednesday 21 October as events happened, checked against SiteNest's logs by PayRiver's forensic investigator before it was given to the trustees.",
            "A report written by Tom Ashworth, General Manager, at 11:00 on Monday 26 October, five days after the alert. Mostly first-hand (PayRiver's emails, the team's actions), but his technical points rely on what Ellie told him.",
            "A report written jointly by the whole CSIRT and the Chair of Trustees at a meeting on 22 October, so it represents an agreed account that every member has signed, including the volunteers who take phone bookings and the PayRiver fraud team.",
            "An automatically generated incident report from the SiteNest control panel, which Tom downloaded and added his own comments to."],
          a: 1, why: "Who, when (Monday 26 October, 11:00), how, first- or second-hand. Nothing says the forensic investigator checked it, and there's no joint signed report." },
        { field: "reliability", q: "How reliable is evidence item 1?",
          options: [
            "Partly reliable. Tom's dates and times from PayRiver's emails, and Priya's 6-of-38 check, are reliable. His statement that the site was restored from a 'clean' backup is contradicted by PayRiver's scan, and his conclusion doesn't use the evidence in items 3 and 4.",
            "Fully reliable, because Tom is the General Manager and leads the CSIRT. As the most senior person involved, his conclusion that PayRiver should check its own systems is the official finding and can be accepted as it is.",
            "Unreliable, because Tom isn't technical, so every part of his report must be ignored, including the times of PayRiver's emails and the results of Priya's check against the booking records.",
            "Highly reliable, because it was written on the same day as PayRiver's first email, while every detail was fresh, so nothing in it could have been forgotten or misremembered. It's also supported by the trustees, who discussed it at their meeting on 26 October and agreed with its conclusion about PayRiver."],
          a: 0, why: "Judge part by part. Facts backed by emails and records are strong. His belief about the 'clean' backup is contradicted by item 1's own PayRiver email and by item 4." },
        { field: "conclusion", q: "Which is the best 'Conclusions' entry for evidence item 1?",
          options: [
            "The report proves the incident was caused by a breach at PayRiver, because PayRiver is a large company and a likely target, so CCT has no responsibility and card payments should restart. The 38 cards were all used at other shops after buying tickets, which shows the fraud happened later, outside CCT, so the theatre's website and box office don't need to be investigated any further.",
            "The report shows the restore fixed the problem, because the website was back online at 19:30 and sales went through normally that evening with no complaints from customers.",
            "The report shows a common point of purchase at CCT, that 32 of the 38 cards were online sales (so not volunteers), and that the restore didn't remove the problem. It also shows serious procedure failures: files restored before copying, and sales continuing. Its conclusion about PayRiver isn't supported.",
            "The report proves a volunteer was copying card numbers from phone bookings, which is why phone bookings were moved to paper and the card machine."],
          a: 2, why: "Say what the item shows (and links to: items 3 and 4), and what it fails to prove." }
      ]
    },
    {
      item: 2,
      clues: [
        { q: "Find the line showing a known security fix had been ignored for weeks.", a: "3 updates available: QuickTix 3.4", why: "QuickTix 3.4 fixes the file-upload weakness in notice QT-2026-07 (item 4). It had been waiting since mid-September, and policy says install updates within 14 days." },
        { q: "Find the line that was an early warning sign of the skimming code.", a: "showed two card boxes for a second, then one disappeared", why: "Skimmers often add a fake card form, or slow the page while sending the data elsewhere. This was reported on 5 October and dismissed." },
        { q: "Find the line where Ellie found the malicious code.", a: "it loads a script from https://cdn-quicktix-assets.com/v3/analytics.js", why: "A look-alike domain, not QuickTix's real assets.quicktix.co.uk. It was registered on 28 September (item 4), a few days before the change." },
        { q: "Find the line where the best evidence of the attack was destroyed.", a: "I didn't save a copy of checkout.js before I deleted the line", why: "Without a copy, nobody can examine the exact code, what it sent, or where it sent it. Policy says take a copy of all files first." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 2?",
          options: [
            "A written statement by Ellie Park, volunteer web lead, at 14:00 on Thursday 22 October, the day after the alert. It's first-hand about her own actions, but she has an interest in how her work is judged, and she isn't a trained investigator.",
            "A transcript of an interview with Ellie carried out by PayRiver's PCI forensic investigator on Thursday morning, which was recorded and checked against the hosting logs.",
            "A statement written by Priya Nair describing what Ellie did on 21 and 22 October, based on what she saw while working in the box office. Priya was present for most of what Ellie did, so the statement is a reliable first-hand account of the restore and the code change.",
            "A report produced automatically by the PageCraft dashboard on 22 October, listing every change made to the website since March, together with Ellie's own notes explaining each one and a copy of the original checkout.js file she removed the line from."],
          a: 0, why: "Who, when, how, and possible bias. No investigator interview has happened yet, and she says she didn't keep a copy of checkout.js." },
        { field: "detail", q: "Which detail from item 2, linked to another item, matters most?",
          options: [
            "Ellie built the website in March 2026, so she knows it better than anyone else. That means her view that the site looked normal on 21 October can be trusted over PayRiver's scan, and the investigation should accept it.",
            "The 'boxoffice' password is written in the volunteers' handbook. This proves the attacker logged in as 'boxoffice', because item 3 shows boxoffice logins on 3, 12 and 19 October. The fact that Priya and three volunteers know the password means any of them could have made the change, so they should all be interviewed.",
            "The extra line in checkout.js matches the 'checkout.js modified' row at 23:44 on 2 October in item 3. It was made with no user logged in, just after a file was uploaded through QuickTix's upload.php, which is the weakness in notice QT-2026-07 (item 4).",
            "Ellie spends three hours a week on the website, which shows that CCT doesn't have enough resources for web security, and is the only cause of the incident."],
          a: 2, why: "Chain the evidence: the code she found → the time it changed → how it changed → the published weakness. The boxoffice logins in item 3 all come from the theatre's own IP." },
        { field: "reliability", q: "How reliable is evidence item 2?",
          options: [
            "Unreliable, because Ellie is a student volunteer, not a professional, so her account of her own actions and what she found in the code can't be accepted at all.",
            "Mostly reliable where it can be checked. Her logins, the restore and the deleted line all appear in item 3. Her description of the malicious line can't be checked, because she deleted it without keeping a copy, and her decision to delay updates shows she has a reason to play down her role.",
            "Fully reliable, because she was honest about making mistakes, and someone who admits mistakes must be telling the truth about everything else, including the exact domain the script came from.",
            "Reliable only for 21 October, because the statement was written before the logs were downloaded, so anything she says about the other dates is guesswork. For example, her claim about the customer email on 5 October can't be checked against anything else, and neither can the version numbers she gives for the updates, so they must be ignored."],
          a: 1, why: "Reliability goes up where independent logs confirm it and down where evidence can't be checked. Honesty about mistakes is a good sign, but it isn't proof." }
      ]
    },
    {
      item: 3,
      clues: [
        { q: "Find the row where the attacker used the plugin weakness.", a: "POST /plugins/quicktix/upload.php", why: "A file upload with no one logged in. That's exactly the QuickTix 3.0–3.3 weakness (item 4). img_7731.php is code disguised as an image name." },
        { q: "Find the row where the payment page was changed by the attacker.", a: "| 02/10 | 23:44 | File | (none) |", why: "checkout.js changed with no user and from the attacker's IP, three minutes after the upload. The skimming started here, the day before the first fraudulent purchase (3 October)." },
        { q: "Find the row showing the attacker tried, and failed, to use a stolen password first.", a: "| 02/10 | 23:34 | Login | ellie |", why: "Wrong passwords for 'boxoffice' and 'ellie' from 193.42.118.54. The attacker didn't know the passwords. That points away from the shared password and towards the plugin weakness." },
        { q: "Find the row that shows the restore brought the infected file straight back.", a: "Restore from backup 21/10 02:00 started", why: "The backup was from 21 October, 18 days after the 2 October change. Backups are kept only 7 days (item 4), so no clean copy existed. The restore put the skimmer back." },
        { q: "Find the row showing the attacker checked the plugin version before attacking.", a: "plugin version shown: 3.2", why: "Reconnaissance on 28 September, the same day the look-alike domain was registered (item 4). The attacker confirmed the site ran a vulnerable version first. A targeted, planned attack." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 3?",
          options: [
            "Downloaded by Ellie Park from the SiteNest control panel as a CSV at 11:30 on Thursday 22 October, after she had already restored the site and deleted the malicious line. SiteNest keeps logs for 60 days, so the 2 October entries survived. No hash was recorded.",
            "Copied from the box office PCs by Ellie using antivirus software, which records every change made to the website from the theatre's network.",
            "Produced by PayRiver's PCI forensic investigator from SiteNest's servers under a write blocker, with a chain of custody record showing who handled it, when they handled it and why, signed by SiteNest's security team.",
            "Downloaded by Tom Ashworth on Wednesday 21 October at 15:10, as soon as PayRiver's email arrived and before anyone changed the website."],
          a: 0, why: "Who, when, how and what came first. The restore and the deletion come before it, but the logs live with SiteNest, so they survived, which is a key point about reliability." },
        { field: "reliability", q: "How reliable is evidence item 3?",
          options: [
            "Unreliable, because the website was restored from a backup before the logs were downloaded, and a restore replaces the logs as well as the files, so the October entries must be from the backup.",
            "Fully reliable and complete, because it records every visit to the website, so it shows which of the 38 customers had their cards skimmed and exactly when each card was stolen.",
            "Highly reliable: created automatically by SiteNest and kept outside the website, so the restore didn't affect it. Limits: it only records logins, file changes and flagged requests, not every page visit. An IP address is a connection, not a person. It's an extract.",
            "Unreliable, because Ellie downloaded it herself, and she could have edited the CSV file before giving it to the CSIRT, so it should be treated as part of her statement."],
          a: 2, why: "Third-party logs survive changes to the site. State what they don't record, and treat the risk of editing as a question about chain of custody rather than as proof it was changed." },
        { field: "conclusion", q: "Which conclusion does item 3 best support?",
          options: [
            "An attacker logged in as 'boxoffice' using the password from the volunteers' handbook and changed checkout.js, which is why the password was changed on 22 October.",
            "An attacker at 193.42.118.54 failed to log in, then uploaded a file through QuickTix's upload.php without logging in, used it to change checkout.js at 23:44 on 2 October, and deleted the uploaded file. The restore on 21 October used a backup that already contained the change.",
            "Nothing suspicious happened on the website, because every file change in October was made by Ellie, which means the cards must have been taken somewhere else, such as PayRiver.",
            "The box office PCs were used to change the website, because the 'boxoffice' account logged in from 151.224.6.88 several times during the period when the cards were being stolen. These logins happened on the same days that some of the 38 cards were used, so a volunteer on the box office PCs is the most likely person to have changed the payment page."],
          a: 1, why: "Every login as 'boxoffice' failed from the attacker's IP. The successful ones are from the theatre's own IP during opening hours, which is normal use." }
      ]
    },
    {
      item: 4,
      clues: [
        { q: "Find the line that describes exactly how the attacker got in.", a: "allows anyone to upload files to a website through upload.php without logging in", why: "This matches item 3's 23:41 upload with user '(none)'. CCT was on 3.2, which is affected." },
        { q: "Find the line that explains why the restore couldn't work.", a: "Backups are kept for 7 days, then deleted", why: "The change was made on 2 October and discovered on 21 October. Every backup that still existed contained the skimmer." },
        { q: "Find the line showing CCT, not PayRiver, is responsible for the checkout page.", a: "CCT is responsible for keeping the checkout page secure", why: "Under the merchant agreement and PCI DSS, the security of a payment page hosted on CCT's site is CCT's job. 'PayRiver should check its systems' misses this." },
        { q: "Find the line showing the attacker's domain was prepared in advance.", a: "registered on 28 September 2026", why: "Four days before the attack. It was a planned operation using a name designed to look like QuickTix." },
        { q: "Find the line showing far more customers may be affected than the 38 reported.", a: "412 card payments were taken through the checkout page", why: "Every card typed into the infected page between 3 and 22 October could have been stolen. All 412 customers need telling, not just the 38." }
      ],
      mcq: [
        { field: "method", q: "Which is the best 'Method of acquiring the evidence' entry for evidence item 4?",
          options: [
            "Background information apparently compiled from PayRiver's merchant agreement, QuickTix's published notice, SiteNest's backup settings and PixelPress's domain check of 23 October. The author and date of the document aren't stated.",
            "A forensic report from PayRiver's PCI investigator, written after examining the website on 22 October, which confirms how the attacker got in.",
            "A first-hand statement by the QuickTix developer, who examined CCT's website and confirmed the plugin version and the exact time it was attacked, signed and dated 22 October and supplied with a copy of the malicious script for analysis.",
            "Information recorded by the box office PCs' antivirus software, which keeps a list of the plugins and passwords used on the website."],
          a: 0, why: "When the author and method aren't stated, say so. It matters for reliability. No forensic report or developer statement is in the evidence." },
        { field: "detail", q: "Which detail from item 4 changes the investigation most?",
          options: [
            "PageCraft has no limit on failed login attempts and no MFA, which proves that the attacker guessed the 'boxoffice' password by brute force and logged in to change the payment page.",
            "The box office PCs run Windows 10, which is out of date, so they must have been infected with malware that read the card numbers as volunteers typed them in during phone bookings. The antivirus scan wouldn't detect this kind of malware, which explains why Ellie's scan found nothing, so the PCs must still be infected.",
            "Phone bookings were typed into the checkout page, so the six phone-booking cards prove that a volunteer was involved.",
            "The QuickTix notice describes file upload without logging in, which CCT's version (3.2) had. Combined with backups kept for only 7 days, it explains both how checkout.js was changed on 2 October and why restoring on 21 October couldn't remove it."],
          a: 3, why: "Item 3 shows the logins failed, so brute force didn't work. Phone-booking cards were typed into the same infected page, so the skimmer explains them too." },
        { field: "conclusion", q: "Which 'Conclusions' entry for item 4 is strongest?",
          options: [
            "Item 4 shows that PayRiver is responsible, because it processes the payments, so the merchant agreement means PayRiver must pay for the fraud and fix the problem. The PCI DSS rules only apply to large companies like PayRiver that handle millions of payments, not to small charities, so CCT doesn't need to do anything more than wait for PayRiver to finish.",
            "Item 4 identifies the most likely route (the unpatched QuickTix upload weakness), shows the attack was planned (domain registered 28 September), shows CCT is responsible for the checkout page under PCI DSS, and explains why the restore failed (7-day backups). It doesn't prove what data the script sent: the copy of checkout.js wasn't kept.",
            "Item 4 shows the incident was caused entirely by the volunteers' handbook, because writing a password down is the main way websites get hacked.",
            "Item 4 proves the website is safe now, because PixelPress checked the domain on 23 October and the line in checkout.js was removed on 22 October."],
          a: 1, why: "Rule things in and out, and say what can't be proven. Other files could still have been changed, so 'safe now' is unproven." }
      ]
    },
    {
      item: 5,
      clues: [
        { q: "Find the line that rules out the theatre network as the place where the website was changed.", a: "The website is NOT on the theatre network", why: "The checkout page lives at SiteNest, so malware on a box office PC couldn't change it for online customers on their own devices." },
        { q: "Find the line that lets you identify which IP addresses in item 3 belong to CCT and Ellie.", a: "The theatre's public IP address is 151.224.6.88", why: "Every successful 'boxoffice' login in item 3 is from 151.224.6.88, the theatre itself. The attacker's 193.42.118.54 isn't any of the listed addresses." },
        { q: "Find the line showing a weakness that wasn't used here, but should be reported.", a: "share one switch with the café bar till and the lighting desk", why: "A flat network: if any device were compromised it could reach the box office PCs. It didn't happen this time, but it's worth raising in Activity 5." }
      ],
      mcq: [
        { field: "reliability", q: "How reliable is the network diagram?",
          options: [
            "Unreliable, because it was drawn by a volunteer rather than a professional, so it can't be used for anything in the investigation.",
            "Fully reliable, because it shows the website and every device that has ever connected to it, including customers' phones and laptops.",
            "Fairly reliable: drawn by the person who set up the systems, after the incident. It's a hand-drawn summary, not a scan, and the key system, the website, is off-site and only shown as a note.",
            "Unreliable, because it doesn't show the SiteNest data centre in detail, so nothing can be said about the website, and the investigation should rely on PayRiver instead. PayRiver's investigator has more information about the website than the diagram does, so it adds nothing."],
          a: 2, why: "Say who drew it, when and how, and what it can and can't show." },
        { field: "conclusion", q: "Which conclusion does item 5 support?",
          options: [
            "The incident must have started on the theatre network, because the box office PCs share a switch with the café till, and the till takes card payments too.",
            "The website is managed over the internet from anywhere, so the theatre network didn't need to be involved. It also lets you identify the theatre's and Ellie's IPs, which shows 193.42.118.54 was an outsider. The flat network is a separate weakness to fix.",
            "The guest Wi-Fi was used to attack the website, because members of the public can connect to it during shows and use the PageCraft admin page.",
            "The diagram shows that the router's firewall stopped the attack, because no ports are forwarded, so the website couldn't have been changed. The router would have blocked any connection from 193.42.118.54, so the attacker must have been inside the theatre at the time, connected to one of the switch's ports."],
          a: 1, why: "The firewall protects the theatre, not a website hosted elsewhere. Use the IP list to rule people in and out." }
      ]
    }
  ],

  alternatives: [
    { cause: "A breach at PayRiver", verdict: "no",
      for: "PayRiver handles every payment, and large payment companies are targets.",
      against: "PayRiver found the common point of purchase was CCT only. Their scan found a script from an unrecognised domain on CCT's checkout page, and CCT is responsible for that page (item 4)." },
    { cause: "A dishonest volunteer copying card numbers from phone bookings", verdict: "no",
      for: "Volunteers typed six of the cards in themselves, and they know the boxoffice password.",
      against: "32 of the 38 cards were online purchases that volunteers never saw (item 1). One cause explains all 38 cards: the infected checkout page, which the phone bookings were typed into too." },
    { cause: "Malware on a box office PC", verdict: "no",
      for: "The PCs run Windows 10 and are on a flat network.",
      against: "Online customers used their own devices. The website is off-site (item 5). Scans found nothing. The change to checkout.js came from an outside IP." },
    { cause: "Attacker logging in with the shared 'boxoffice' password", verdict: "partly",
      for: "The password was in the handbook, unchanged since March, with no MFA or lockout.",
      against: "All four login attempts from 193.42.118.54 failed (item 3). The change was made with no one logged in. The shared password is a real weakness, but it isn't what was used here." },
    { cause: "Unpatched QuickTix upload weakness used to add a skimming script", verdict: "yes",
      for: "Notice QT-2026-07 describes upload without login. CCT was on 3.2 with 3.4 waiting. Upload at 23:41, checkout.js changed at 23:44 with no user, look-alike domain registered 28 Sept, frauds from 3 Oct, a customer saw two card boxes on 5 Oct, and the script was still present after the 7-day-old backup was restored.",
      against: "The copy of checkout.js wasn't kept, and img_7731.php was deleted, so the exact code can't be examined. Other files may also have been changed." }
  ],
  overall: {
    q: "Which overall conclusion would reach Band 4 for Activity 4?",
    options: [
      "The most probable cause is a dishonest volunteer copying card numbers during phone bookings and passing them on. The volunteers knew the boxoffice password and used the checkout page every day, and the six phone bookings prove they had direct access to card numbers. Moving phone bookings to paper has fixed the problem, so card payments can now restart.",
      "The most probable cause is a breach at PayRiver, because PayRiver processes every card payment, and the restore from backup means CCT's website is now in the same state as before. PayRiver should investigate its own systems. Any script on the checkout page is likely to be part of PayRiver's own fraud checks.",
      "The most probable cause is a skimming script added to checkout.js at 23:44 on 2 October, using QuickTix 3.2's unauthenticated upload weakness (items 3, 4). That fits the look-alike domain, frauds starting 3 October, the 'two card boxes' complaint, and PayRiver's scan after the restore. A volunteer is ruled out (32 of 38 cards online), as are box office malware and PayRiver. The shared password wasn't used (logins failed). Limits: the malicious file wasn't preserved.",
      "The most probable cause is malware on the box office PCs, because they run Windows 10 and share a network switch with the café bar till and the lighting desk. The malware would have read card numbers as they were typed. The antivirus scan may have missed it, so both PCs should be replaced before the Christmas show opens on 4 December."
    ],
    a: 2,
    why: "Band 4 names the chain of evidence, deals with each alternative, and admits the limits."
  },

  breaches: [
    { did: "QuickTix 3.4 had been available since mid-September and still wasn't installed on 21 October.", rule: "Updates to the website software and plugins must be installed within 14 days of being released.", area: "procedure" },
    { did: "The 'boxoffice' admin login was shared by four people and written in a handbook.", rule: "Admin accounts must not be shared.", area: "procedure" },
    { did: "Volunteers typed phone customers' card numbers into the website checkout page.", rule: "Card details must only be entered into the checkout page by the customer, or by staff using the card machine.", area: "procedure" },
    { did: "Ellie restored the website from a backup, then deleted the malicious line, without taking a copy first.", rule: "Do not change, delete or restore website files until PayRiver or its forensic investigator agrees.", area: "adherence" },
    { did: "The website carried on selling tickets on the evening of 21 October.", rule: "Take the checkout page offline until the cause is found.", area: "adherence" },
    { did: "Tom told PayRiver 'no problems found' and asked to restart payments, without telling customers.", rule: "Customers whose card details may have been taken must be told without undue delay", area: "adherence" },
    { did: "Tom told the Chair of Trustees five days later, at the next trustees' meeting.", rule: "The Chair of Trustees must be told the same day", area: "adherence" }
  ],
  areas: [
    { key: "adherence", name: "Adherence to forensic procedures", q: "Which improvement best addresses how the CSIRT FOLLOWED procedure in this incident?",
      options: [
        "Replace the volunteer web lead with a paid web developer, so that someone with more experience is in charge of the website and mistakes like restoring from a backup don't happen again.",
        "Create a one-page 'card compromise checklist' kept with the policy. Take the checkout page offline at once; download a full copy of the site files and logs, record a hash and who made it; change nothing until PayRiver's investigator agrees; then tell customers. Here, that would have kept checkout.js and stopped the evening's sales on an infected page.",
        "Tell the CSIRT to read the policy more carefully next time, and send them a reminder email about the importance of following procedures when PayRiver contacts the theatre.",
        "Ask PayRiver to take over all future investigations, so that the CSIRT doesn't need to follow any procedure, and the theatre can carry on selling tickets while PayRiver checks the website in the background and reports back."],
      a: 1, why: "Make the procedure usable under pressure, and tie each step to the failure it would have prevented here." },
    { key: "procedure", name: "Forensic procedure and protection measures", q: "Which set of improvements is strongest for this incident?",
      options: [
        "Install the 3 updates now and turn on automatic security updates for plugins. Give each person their own admin account with MFA, and remove the shared 'boxoffice' login. Keep backups for at least 90 days. Add a file-change alert for the plugin folder. Use the card machine for phone bookings. Together these close the route, catch changes fast, and make a clean restore possible.",
        "Replace both box office PCs with new Windows 11 PCs, and add a stronger firewall to the theatre network, so that card numbers typed in at the box office are protected from hackers. The new PCs would also come with up-to-date antivirus software, which would detect any skimming code before it could reach the checkout page, and a firewall upgrade would block attackers' IP addresses like 193.42.118.54 from reaching the theatre.",
        "Stop taking card payments online altogether, and sell tickets only at the box office for cash or by card machine, because websites can always be hacked.",
        "Change the 'boxoffice' password every month and make it longer, so that attackers can't log in to the PageCraft admin page."],
      a: 0, why: "Link each measure to the route used and the failures found (patching, shared login, backup retention, no monitoring). New PCs and a firewall protect the wrong place." },
    { key: "documentation", name: "Security documentation", q: "Which documentation change would most help prevent a repeat?",
      options: [
        "Remove the requirement to take the checkout page offline, because it stops the theatre selling tickets, which is bad for a charity's income.",
        "Make the policy longer by adding a full copy of the PCI DSS standard, so that volunteers can look up any rule they need.",
        "Add a section saying that volunteers must not be involved in managing the website, and that only paid staff may look after it. Paid staff have more time and are more likely to install updates within 14 days, and they can be disciplined if they don't, which volunteers can't.",
        "Add a named owner and a monthly check for updates (with a log of updates installed), a backup section (90-day retention, monthly test restore), an evidence section (copy before change, who to call), and an 'out of hours' contact for PayRiver."],
      a: 3, why: "The policy already said 'update within 14 days', but nobody owned it or checked it. Documentation needs owners, records and checks, not just rules." }
  ],

  write4: {
    item: 3,
    prompt: "Write the full Activity 4 template entry for evidence item 3 (the SiteNest hosting logs). Use all four headings.",
    model: [
      "Method of acquiring the evidence: Downloaded as a CSV by Ellie Park from the SiteNest control panel at 11:30 on Thursday 22 October. This was after she had restored the site (21 October, 18:00) and deleted the malicious line (22 October, 10:40), both of which appear in the log. The logs are stored by SiteNest outside the website, and kept for 60 days, so the 2 October entries survived the restore. No hash value or chain of custody record was made.",
      "Evidence detail: On 2 October from 23:31 to 23:34 there were four failed logins (three for 'boxoffice', one for 'ellie') from 193.42.118.54. At 23:41 a file, img_7731.php, was uploaded through /plugins/quicktix/upload.php with no user logged in. It was opened at 23:43. At 23:44 checkout.js was modified, again with no user, and at 23:46 the uploaded file was deleted. The first fraudulent purchase was on 3 October (item 1). The restore on 21 October used that morning's 02:00 backup. All successful 'boxoffice' logins come from 151.224.6.88, the theatre (item 5).",
      "Evidence reliability: High. It was generated automatically by SiteNest and held off the website, so the restore didn't affect it. Limits: it records only logins, file changes and flagged requests, not every page view or what the script sent. An IP address identifies a connection, not a person. It's an extract, and Ellie, who has an interest in the outcome, downloaded it with no hash.",
      "Conclusions: The attacker didn't know the admin passwords. Instead they used QuickTix's upload weakness (item 4) to run their own code and change checkout.js, then deleted their tool. That makes the shared password a weakness, but not the route used. Because the infected file was 18 days old and backups last only 7 days (item 4), the restore put the skimmer straight back."
    ],
    checks: [
      "I said WHO downloaded it, WHEN, HOW, and what had changed on the site before",
      "I explained why the restore didn't destroy the logs",
      "I quoted times, the attacker's IP, the file names and '(none)'",
      "I explained what the failed logins mean",
      "I linked to at least two other items (1, 4, 5)",
      "I gave reliability strengths AND limits",
      "My conclusion explains both the route in and why the restore failed"
    ]
  },
  write5: {
    prompt: "Write one Activity 5 section: 'The forensic procedure and current security protection measures'. Give at least three weaknesses, each with an improvement and how it prevents a repeat.",
    model: [
      "Patching: QuickTix 3.4, which fixed the upload weakness, was available from 9 September. CCT was still on 3.2 on 21 October, against the policy's 14-day rule. Improvement: switch on automatic security updates for plugins, and have a named person check the dashboard every week and record it in an update log. This closes the exact route the attacker used, within days rather than months.",
      "Backups: Backups were kept for only 7 days, so when the problem was found 19 days later every backup was already infected. Improvement: keep backups for 90 days, and test a restore every month. A clean copy from before 2 October would then have existed, and an investigator could have compared old and new files to find every change.",
      "Monitoring: Nobody noticed checkout.js change on 2 October, and a customer's warning on 5 October was dismissed. Improvement: a free file-change alert on the plugin folder, emailing two people whenever a file changes, plus a rule that any report of an odd checkout page is checked against the code, not just by trying it on a phone. This would have cut the skimming from 19 days to hours.",
      "Accounts and card handling: One shared admin login, written in a handbook, with no MFA and no lockout. And phone bookings typed into the website. Improvement: individual admin accounts with MFA and a lockout, and phone payments taken on the card machine. This wasn't the route this time, but it's the next easiest way in, and it takes volunteers out of the card data path."
    ],
    checks: [
      "Each weakness is specific to THIS incident (versions, dates, settings)",
      "Each improvement says exactly what to do",
      "Each improvement explains HOW it prevents a repeat",
      "I covered patching / updates",
      "I covered backups and why the restore failed",
      "I covered detection or monitoring",
      "I used correct technical terms (PCI DSS, MFA, plugin, script)"
    ]
  }
});
