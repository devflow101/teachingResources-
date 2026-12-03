/* Incident Room – Case 1: Brackenmoor Storage Centre.
   Original scenario written to match the reading load, evidence types and difficulty of
   Pearson Unit 11 Part B papers (Jan 2022 – Jun 2025). Not Pearson material.
   Authoring format for evidence "lines":
     "## text"   heading            "- text"   bullet
     "| a | b |" table row (first row of a table = header)   "> text" small note
     anything else = paragraph. Every line is one clickable unit in clue hunts.
   Clue answers are short substrings that appear in exactly one line of that item. */

window.CASES = window.CASES || [];
window.CASES.push({
  id: "bsc",
  title: "Brackenmoor Storage Centre",
  short: "BSC",
  incident: "20261107-01",
  tagline: "Three storage units opened in the middle of the night. Nobody used a key.",
  intro: ["&gt; SITE BSC-01 // BRACKENMOOR STORAGE CENTRE", "&gt; SAT 07 NOV 2026 · 02:16 · UNIT 52 · <span class='red'>UNLOCKED</span>", "&gt; 02:14 · UNIT 37 · <span class='red'>UNLOCKED</span> &nbsp; 02:29 · UNIT 88 · <span class='red'>UNLOCKED</span>"],

  brief: [
    "## Set task brief",
    "Brackenmoor Storage Centre (BSC) is a self-storage business on an industrial estate on the edge of Ashby Vale. It is owned by Dalia Okafor.",
    "BSC rents 140 storage units of different sizes to households and small businesses. Units are arranged along three indoor corridors (A, B and C) inside one large steel building. A reception building next to the main gate contains the office, a small customer lounge and a comms cupboard.",
    "Customers drive in through an automatic gate. They open the gate by typing a six-digit PIN on a keypad. Each unit has a smart lock. Customers unlock their own unit with the BSC app on their phone, which talks to the lock by Bluetooth. Staff can also open any unit from the lock system's admin page, for example when a customer has lost their phone.",
    "The site is open to customers from 06:00 to 22:00, seven days a week. Reception is staffed from 08:00 to 18:00. There are no staff on site overnight.",
    "## Client brief",
    "You advised Dalia on cyber security when BSC installed the smart lock system. She has now asked you to review the investigation of a cyber security incident.",
    "The incident happened in the early hours of Saturday 7 November 2026. A customer was told by the app that her unit had been unlocked at night. When she visited, items were missing from the unit.",
    "BSC's Site Manager led an investigation and wrote a report. Dalia is not convinced by its conclusion and wants an independent view.",
    "## Evidence items from the security incident at BSC",
    "Evidence items include:",
    "- 1. Site Manager's report",
    "- 2. Duty Assistant's statement",
    "- 3. Lock system event log (extract)",
    "- 4. Lock system and remote access details",
    "- 5. Network diagram",
    "- 6. Cyber security document – incident management policy"
  ],

  evidence: [
    {
      n: 1, title: "Site Manager's report", kind: "text",
      lines: [
        "## Cyber security incident report. Incident number 20261107-01",
        "Monday 9 November 2026, 15:30. Glen Arkwright, Site Manager, Brackenmoor Storage Centre.",
        "## Team members",
        "Glen Arkwright: Site Manager (Team Leader)",
        "Priti Sandhu: Duty Assistant",
        "Dalia Okafor: Owner",
        "Owen Pryce: ByteSure IT, our IT contractor (joined by phone)",
        "## Situation",
        "I was not working on Saturday 7 or Sunday 8 November. Priti Sandhu was the Duty Assistant on Saturday.",
        "On Sunday at 18:30 I read an email from Priti, sent at 11:40 on Saturday. It said a customer, Mrs Achebe (unit 52), had reported that her unit was unlocked overnight and that some of her belongings were missing. Priti had also found that units 37 and 88 showed unlock events at about the same time.",
        "Priti had restarted the lock gateway on Saturday morning because she thought it was the 'phantom unlock' fault that LockLink told us about in September. She had also recorded a short CCTV clip on her phone.",
        "I phoned Owen Pryce at ByteSure IT at 08:30 on Monday and asked him to come in.",
        "## The investigation",
        "The CSIRT met at 10:00 on Monday 9 November in the office. Glen Arkwright, Priti Sandhu and Dalia Okafor were present. Owen Pryce joined by phone at 10:45 and arrived on site at 11:30.",
        "Mrs Achebe had told Priti on Saturday that she would report the theft to the police herself. We decided there was no need for BSC to contact the police as well.",
        "Material considered:",
        "- Priti's statement (see evidence item 2)",
        "- The lock system event log, downloaded from the LockLink cloud portal by Owen at 11:50 (see evidence item 3)",
        "- Details of the lock system (see evidence item 4)",
        "- The CCTV clip on Priti's phone.",
        "Owen tried to look at the lock gateway's own web access log, which shows which pages were used on the admin site and from which device. The gateway keeps this log in its memory only, and it was empty after Priti's restart. Only the events that the gateway sends to the LockLink cloud portal once an hour were available.",
        "Owen used the recorder's export function to copy the CCTV footage for Saturday 01:00 to 04:00 onto a USB memory stick at 12:15. He took the memory stick back to the ByteSure office to view it in more detail. The recorder keeps footage for 72 hours, so this was the last chance to save it.",
        "Owen also checked the office PC. Its Windows log shows the last log-off was at 18:02 on Friday 6 November, and the next log-on was by Priti at 08:55 on Saturday.",
        "## Possible causes considered",
        "1. The phantom unlock fault. LockLink warned that gateways on firmware 2.1 sometimes record unlock events that did not really happen. Our gateway is on firmware 2.1. However, Mrs Achebe's belongings really were missing, so at least one unlock was real.",
        "2. A former customer. The event log shows the gate was opened at 02:09 with PIN 441726. This PIN belongs to customer account C-0611, which was closed in August 2026. The PIN was never deleted from the gate system. The former customer rented unit 61, which is on corridor B, the same corridor as unit 52.",
        "3. Someone breaking the locks. Mrs Achebe said the lock on unit 52 was not damaged, and Priti found no damage to units 37 or 88.",
        "## Remedial action",
        "- Owen changed the password for every account on the lock system admin page.",
        "- Owen updated the lock gateway firmware to version 2.4.",
        "- Owen removed the port forwarding rule on the router (see evidence item 5).",
        "- We checked the gate PIN list and found 23 PINs belonging to closed accounts. All 23 were deleted.",
        "- Customers of units 37 and 88 were emailed on Monday afternoon and asked to check their units.",
        "## Conclusions",
        "The most likely cause is that the former customer from account C-0611 used their old PIN to get onto the site and somehow opened the three units, possibly helped by the phantom unlock fault. We have passed the customer's name to Mrs Achebe so that she can give it to the police."
      ]
    },
    {
      n: 2, title: "Duty Assistant's statement", kind: "text",
      lines: [
        "## Statement. Saturday 7 November 2026, written at 12:30",
        "Priti Sandhu, Duty Assistant, Brackenmoor Storage Centre.",
        "I opened reception at 08:50 and logged on to the office PC at 08:55. Everything looked normal.",
        "At 09:40 I took a phone call from Mrs Achebe, who rents unit 52. She said she woke up to a notification on the BSC app at 09:20 saying 'Unit 52 unlocked 02:16 (admin)'. She had not been to the site since Wednesday. I logged the call on the reception call sheet.",
        "I logged in to the LockLink cloud portal on the office PC using the office account. Unit 52 showed an unlock at 02:16 and a lock at 02:27. I looked at the rest of the night and saw that units 37 and 88 also had unlock events between 02:14 and 02:31. There was nothing for any other unit.",
        "I remembered the email from LockLink in September about the 'phantom unlock' fault. It said restarting the gateway clears the fault until a firmware update is available. At 10:05 I restarted the gateway by switching it off at the plug in the comms cupboard and switching it on again. It took about four minutes to come back. After that, the portal showed no new unlock events.",
        "I phoned Mrs Achebe back at 10:20 and told her it was probably a fault with the system and that her unit was locked.",
        "Mrs Achebe arrived at 11:15 to check her unit. She told me a cordless drill set, a mountain bike and a box of jewellery were missing. She said the lock was working normally and there was no damage. She was very upset and said she would report it to the police herself.",
        "I went to look at units 37 and 88. Both were locked and I could not see any damage. I did not open them because the customers were not there. I did not phone those customers because I wanted to speak to Glen first.",
        "I emailed Glen at 11:40 because he was not working this weekend. I did not want to disturb him on his day off by phoning the duty mobile.",
        "I looked at the CCTV on the recorder in the office. Camera 4 covers corridor B. It shows a person in a dark hooded top walking along corridor B at 03:12 and going into a unit near the middle of the corridor. The person comes out at 03:25 pushing a bike and carrying a box. The face cannot be seen. I could not see which unit number it was because of the angle.",
        "I recorded the camera 4 footage on my own phone by filming the recorder screen at 12:10, so I could show it to Glen. The clip is about 50 seconds long.",
        "Camera 6 covers corridor C, where unit 88 is. It only records when it detects movement. There was no recording from camera 6 between 01:50 and 03:10.",
        "I also noticed that the time on the CCTV recorder screen is one hour ahead of the office PC clock. I think it has been like that since the clocks went back at the end of October.",
        "I locked up at 18:00 as normal. Nothing else unusual happened today."
      ]
    },
    {
      n: 3, title: "Lock system event log (extract)", kind: "table",
      lines: [
        "## LockLink cloud portal – event log for site BSC-01",
        "Downloaded by Owen Pryce (ByteSure IT) on Monday 9 November 2026 at 11:50 using the office account. Exported as a CSV file and printed. Filter: Friday 6 November 22:00 to Saturday 7 November 10:30. Times shown in the portal's time zone (UTC).",
        "> The gateway sends its events to the portal once an hour, on the hour. Method: APP = customer app by Bluetooth; PIN = gate keypad; ADMIN-OVR = override from the admin page; SYS = automatic system event. Source shows the IP address that an admin page login came from.",
        "| Date | Time | Device | Event | Method | User / account | Source |",
        "| 06/11 | 21:47 | Unit 112 | Unlock | APP | C-1120 | – |",
        "| 06/11 | 21:52 | Unit 112 | Lock | APP | C-1120 | – |",
        "| 06/11 | 21:58 | Gate | Exit | SYS | – | – |",
        "| 06/11 | 22:00 | Gate | Mode: night (PIN only) | SYS | – | – |",
        "| 06/11 | 23:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 00:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 00:41 | Unit 19 | Unlock | SYS | – | – |",
        "| 07/11 | 00:41 | Unit 19 | Lock | SYS | – | – |",
        "| 07/11 | 01:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 01:58 | Admin page | Login success | – | installer | 81.94.203.17 |",
        "| 07/11 | 02:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 02:03 | Admin page | Export: customer list | – | installer | 81.94.203.17 |",
        "| 07/11 | 02:09 | Gate | Entry | PIN | C-0611 (closed) | – |",
        "| 07/11 | 02:14 | Unit 37 | Unlock | ADMIN-OVR | installer | 81.94.203.17 |",
        "| 07/11 | 02:16 | Unit 52 | Unlock | ADMIN-OVR | installer | 81.94.203.17 |",
        "| 07/11 | 02:22 | Unit 37 | Lock | ADMIN-OVR | installer | 81.94.203.17 |",
        "| 07/11 | 02:27 | Unit 52 | Lock | ADMIN-OVR | installer | 81.94.203.17 |",
        "| 07/11 | 02:29 | Unit 88 | Unlock | ADMIN-OVR | installer | 81.94.203.17 |",
        "| 07/11 | 02:31 | Unit 88 | Lock | ADMIN-OVR | installer | 81.94.203.17 |",
        "| 07/11 | 02:38 | Gate | Exit | SYS | – | – |",
        "| 07/11 | 02:44 | Admin page | Logout | – | installer | 81.94.203.17 |",
        "| 07/11 | 03:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 04:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 05:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 05:17 | Unit 104 | Unlock | SYS | – | – |",
        "| 07/11 | 05:17 | Unit 104 | Lock | SYS | – | – |",
        "| 07/11 | 06:00 | Gate | Mode: day (PIN only) | SYS | – | – |",
        "| 07/11 | 06:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 07:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 07:34 | Gate | Entry | PIN | C-0457 | – |",
        "| 07/11 | 07:39 | Unit 23 | Unlock | APP | C-0457 | – |",
        "| 07/11 | 08:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 09:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 09:47 | Admin page | Login success | – | office | 192.168.10.21 |",
        "| 07/11 | 10:00 | Gateway | Sync to portal | SYS | – | – |",
        "| 07/11 | 10:05 | Gateway | Power lost | SYS | – | – |",
        "| 07/11 | 10:09 | Gateway | Started. Firmware 2.1. Memory log cleared | SYS | – | – |",
        "| 07/11 | 10:09 | Gateway | Sync to portal | SYS | – | – |"
      ]
    },
    {
      n: 4, title: "Lock system and remote access details", kind: "text",
      lines: [
        "## Smart lock system",
        "The smart lock system was supplied and installed by LockLink Systems Ltd in March 2023.",
        "Each unit lock is battery powered. A lock can only be opened in two ways: by the customer's app over Bluetooth, or by an override sent from the lock gateway. The locks cannot be opened with the gate PIN.",
        "The lock gateway is a small box in the comms cupboard in reception. It controls the gate keypad and all 140 unit locks by radio. It also runs the admin page, a website that staff use to manage customers, PINs and unlocks.",
        "The admin page shows each customer's name, phone number, email address, unit number and gate PIN. It can also export the customer list as a spreadsheet.",
        "## Admin accounts",
        "| Account | Used by | Password set | Notes |",
        "| office | BSC reception staff | Changed every 6 months. Last changed June 2026 | Can manage customers and send overrides |",
        "| installer | LockLink engineers | Set at installation, March 2023. Not changed since | Full access, including firmware and network settings |",
        "| manager | Glen Arkwright | Changed January 2026 | Full access |",
        "The admin page does not use multi-factor authentication. It locks an account for 5 minutes after 10 failed login attempts.",
        "The installer username and password are printed on a label stuck to the lid of the lock gateway, as delivered by LockLink.",
        "## Remote access for LockLink",
        "LockLink asked for remote access so that their engineers could fix faults without visiting. At installation, a LockLink engineer set up a port forwarding rule on the BSC router. This sends any connection from the internet on port 8443 straight to the admin page on the lock gateway.",
        "LockLink engineers last used remote access in May 2025.",
        "## Gateway logs",
        "The gateway keeps two logs:",
        "- An event log. This is copied to the LockLink cloud portal once an hour, on the hour.",
        "- A web access log, showing every page used on the admin site and the device it came from. This is kept in the gateway's memory only and holds the last 500 entries. It is not copied to the portal and is lost if the gateway loses power.",
        "## LockLink service bulletin LL-0923 (emailed to BSC on 14 September 2026)",
        "Some gateways on firmware 2.1 record 'phantom' unlock events. These are recorded with the method SYS and no user. The unlock and lock appear at the same minute. The lock does not physically open. Restarting the gateway stops the events for a few weeks. Firmware 2.4 fixes this fault and also closes a security weakness in the admin page. Please update as soon as possible. Version 2.4 can be installed by your IT provider from the admin page in about 10 minutes.",
        "## CCTV",
        "Six cameras record to a network video recorder (NVR) in the office. Cameras 1 to 5 record all the time. Camera 6 records only when it detects movement. Its infrared lamp, which lets it see in the dark, has not worked since August.",
        "The NVR keeps footage for 72 hours, then records over it. Its clock is set by hand."
      ]
    },
    {
      n: 5, title: "Network diagram", kind: "diagram",
      lines: [
        "## BSC network diagram",
        "> Drawn by Owen Pryce, ByteSure IT, on Monday 9 November 2026, before the remedial actions were carried out.",
        "[[DIAGRAM]]",
        "## Notes on the network",
        "All devices connect to one 16-port switch in the comms cupboard. There are no VLANs, so every device can reach every other device.",
        "The router has one port forwarding rule: internet port 8443 → lock gateway 192.168.10.40, port 8443.",
        "The staff Wi-Fi (BSC-Staff) uses WPA2 with a password known to staff and to ByteSure.",
        "The customer lounge Wi-Fi (BSC-Customers) uses WPA2. Its password is printed on a sign on the lounge wall and has not been changed since 2023. The signal reaches the car park, which is useful for customers loading vans.",
        "The office PC is 192.168.10.21. Addresses on the BSC network are 192.168.10.1 to 192.168.10.254.",
        "The router's public (internet) IP address is 86.12.77.140."
      ],
      diagram: {
        w: 900, h: 480,
        nodes: [
          { id: "internet", x: 450, y: 40, label: "Internet", sub: "", shape: "cloud" },
          { id: "router", x: 450, y: 145, label: "ISP router / firewall", sub: "Public IP 86.12.77.140 · LAN 192.168.10.1", note: "Port forward: internet :8443 → 192.168.10.40" },
          { id: "switch", x: 450, y: 255, label: "16-port switch", sub: "No VLANs" },
          { id: "pc", x: 95, y: 385, label: "Office PC", sub: "192.168.10.21" },
          { id: "nvr", x: 272, y: 385, label: "CCTV recorder (NVR)", sub: "192.168.10.30 · 6 cameras" },
          { id: "gateway", x: 450, y: 385, label: "Lock gateway", sub: "192.168.10.40 · Admin page :8443", note: "Radio link to gate + 140 locks" },
          { id: "apstaff", x: 628, y: 385, label: "Wi-Fi AP (staff)", sub: "BSC-Staff · 192.168.10.50 · WPA2" },
          { id: "apcust", x: 805, y: 385, label: "Wi-Fi AP (customers)", sub: "BSC-Customers · 192.168.10.51 · WPA2" }
        ],
        links: [["internet", "router"], ["router", "switch"], ["switch", "pc"], ["switch", "nvr"], ["switch", "gateway"], ["switch", "apstaff"], ["switch", "apcust"]]
      }
    },
    {
      n: 6, title: "Cyber security document – incident management policy", kind: "policy",
      lines: [
        "## Brackenmoor Storage Centre – Incident management policy",
        "Version 1.2. Approved by Dalia Okafor, March 2023.",
        "## Incident management team",
        "The Computer Security Incident Response Team (CSIRT) shall consist of:",
        "- the Site Manager (Team Leader)",
        "- the member of staff who first dealt with the incident",
        "- BSC's IT contractor.",
        "The Owner shall be told about any incident that involves theft or customer data, and may join the CSIRT.",
        "## Incident reporting",
        "Any member of staff who thinks an IT security incident has happened must report it to the Site Manager straight away, and within one hour at most.",
        "The first report should be by phone. It must be followed by an email.",
        "Outside working hours, staff must phone the Site Manager on the duty mobile (07700 900418).",
        "The CSIRT must keep a written record of the incident from the first report until it is closed.",
        "Security incidents include:",
        "- theft of IT equipment",
        "- theft of company or customer data",
        "- unauthorised access to BSC systems, including the lock system",
        "- infection of BSC systems with malware.",
        "## Incident response procedures",
        "(a) Unauthorised access to systems",
        "- The CSIRT must find out which system was accessed and how access was obtained.",
        "- The CSIRT must change any passwords that may have been used.",
        "- The CSIRT must take action to stop the same thing happening again.",
        "(b) Theft of company or customer data",
        "- The CSIRT must find out exactly what data was taken and when.",
        "- If customers' personal details may have been taken, the Owner must be told the same day.",
        "(c) Theft from storage units",
        "- If there is evidence that goods have been stolen from a unit, the Site Manager must report it to the police and give the police any CCTV footage.",
        "- The Site Manager must contact the customer of the unit on the same day.",
        "(d) Infection of systems with malware",
        "- Any device thought to be infected must be disconnected from the network.",
        "- The IT contractor will clean or rebuild the device.",
        "## Review",
        "This policy will be reviewed every year."
      ]
    }
  ],

  /* ---------------- ACTIVITY 4 ROUNDS: one per evidence item 1–5 ---------------- */
  rounds: [
    {
      item: 1,
      clues: [
        { q: "Find the line that shows when the Site Manager first found out about the incident.", a: "On Sunday at 18:30 I read an email", why: "Glen only knew about it on Sunday evening, about 31 hours after Priti found it. That delay matters for Activity 5." },
        { q: "Find the line that shows how the lock system evidence (item 3) was obtained.", a: "downloaded from the LockLink cloud portal by Owen at 11:50", why: "This is 'method of acquiring the evidence': who, when, how. It came from the cloud copy, not from the gateway itself." },
        { q: "Find the line that explains which evidence was lost, and why.", a: "it was empty after Priti's restart", why: "The gateway's web access log was in memory only. Restarting it destroyed volatile evidence." },
        { q: "Find the line that shows the CCTV copy could have been altered or lost after it was made.", a: "He took the memory stick back to the ByteSure office", why: "No hash value, no chain of custody record, and it left the site on a stick. Its reliability can be challenged." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 1?",
          options: [
            "A written report by Glen Arkwright, Site Manager, at 15:30 on Monday 9 November, two days after the incident. It is mostly second-hand: Glen wasn't on site on Saturday and relies on Priti's email and the CSIRT meeting.",
            "A first-hand report by Glen Arkwright, Site Manager, written on Saturday 7 November while he was investigating on site. It records what he saw himself, so it is a direct account of the incident. Because it was written at the time, while the units were still being checked, it is the most dependable account of the morning.",
            "A report recovered from the office PC by Owen Pryce using forensic imaging software on Monday 9 November, with a hash value recorded to prove it hasn't been changed since it was written.",
            "A report written by the CSIRT as a group at the 10:00 meeting on Monday and signed by all four members, including Owen, who was present on site for the whole meeting."],
          a: 0, why: "Cover who produced it, when, how, and whether it is first-hand. Glen wasn't there on Saturday (line 'I was not working on Saturday 7 or Sunday 8'), it was written on Monday at 15:30, and Owen joined by phone." },
        { field: "reliability", q: "How reliable is evidence item 1 overall?",
          options: [
            "Fully reliable. The Site Manager leads the CSIRT and has the most experience, and the report was checked by the owner, so its account and its conclusion can both be accepted. His account of Saturday matches Priti's email, which confirms it.",
            "Partly reliable. The things Glen checked or did himself (Monday's actions, the PIN list, the remedial actions) are reliable. His account of Saturday is second-hand, and his conclusion ignores what items 3 and 4 show.",
            "Unreliable. Glen made mistakes in his conclusion, so nothing in the report can be used as evidence, and it should be left out of the analysis completely.",
            "Highly reliable, because it was written within an hour of the incident being discovered, while the details were fresh, and it was based on Glen's own observations of the units."],
          a: 1, why: "Judge reliability part by part. Seniority doesn't make a report accurate. A wrong conclusion doesn't make every fact in it useless. And it wasn't written soon after: it was two days later." },
        { field: "conclusion", q: "Which is the best 'Conclusions' entry for evidence item 1?",
          options: [
            "The report proves that the former customer from account C-0611 opened the three units with their old PIN. The phantom fault helped them, so no other cause needs to be considered.",
            "The report shows the phantom unlock fault was the main cause, because the gateway is on firmware 2.1 and the problem stopped as soon as Priti restarted it on Saturday morning. This fits LockLink's September bulletin exactly, and explains why none of the three locks were damaged, so the theft must have happened some other way, at another time.",
            "The report shows the investigation started late and that volatile evidence was lost in the restart. It finds the closed-account PIN but can't explain how three locks opened with no damage. Item 4 says locks can't be opened with a PIN, so the PIN isn't a full explanation.",
            "The report shows the incident was handled correctly: the CSIRT met, passwords were changed and the firmware was updated, so the cause no longer matters for the analysis."],
          a: 2, why: "A strong conclusion for one item says what it does and doesn't prove, and links it to another item (here item 4). Accepting the report's own conclusion uncritically is a Band 1–2 habit." }
      ]
    },
    {
      item: 2,
      clues: [
        { q: "Find the line where volatile evidence was destroyed.", a: "At 10:05 I restarted the gateway", why: "Switching off at the plug wiped the in-memory web access log. That log would have shown which device used the admin page." },
        { q: "Find the line that breaks the out-of-hours reporting rule in the policy (item 6).", a: "I did not want to disturb him on his day off", why: "Policy says: outside working hours, phone the Site Manager on the duty mobile within one hour. Priti emailed instead." },
        { q: "Find the line that makes the CCTV times unreliable.", a: "one hour ahead of the office PC clock", why: "The NVR clock is set by hand and wasn't changed when the clocks went back. So 03:12 on CCTV is really 02:12." },
        { q: "Find the line showing evidence was copied in a way that lowers its reliability.", a: "by filming the recorder screen", why: "A phone recording of a screen loses quality and metadata, and it's on a personal device with no chain of custody." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 2?",
          options: [
            "A second-hand account by Priti Sandhu, written on Monday 9 November for the CSIRT meeting, based on what Mrs Achebe and Glen told her about the weekend.",
            "A first-hand written statement by Priti Sandhu, Duty Assistant, written at 12:30 on Saturday 7 November, about three hours after the first report. It records what she saw and did herself.",
            "A transcript of the reception call sheet and the LockLink portal, printed by Owen Pryce on Monday and annotated by Priti to explain each entry. Because the call sheet was written at the time of each call, this is a first-hand record.",
            "A witness statement taken from Priti by the police on Saturday afternoon, after Mrs Achebe reported the theft, and later passed to BSC by the police."],
          a: 1, why: "Who, when, how and first-hand: the heading line says 'written at 12:30' on Saturday, by Priti herself. Writing it soon after the events helps reliability." },
        { field: "detail", q: "Which detail from item 2, linked to another item, is most important?",
          options: [
            "The CCTV shows the person at 03:12–03:25. Item 3 shows unit 52 was opened at 02:16. So the CCTV doesn't match the log, the person filmed wasn't involved, and the footage can be ignored. The unit 52 theft must have happened at another time.",
            "Camera 6 recorded nothing between 01:50 and 03:10. This proves no one went into corridor C, so unit 88's unlock in item 3 must have been a phantom event.",
            "The CCTV time of 03:12–03:25 is one hour fast, so it's really about 02:12–02:25. That matches the unit 52 unlock at 02:16 and lock at 02:27 in item 3, and the person leaves with a bike and a box.",
            "Mrs Achebe got her app notification at 09:20. This proves the gateway sent the alert as soon as the unit was opened, so the times in item 3 can't be trusted."],
          a: 2, why: "Only the corrected time makes the CCTV match the log. Camera 6 records on motion only and its infrared lamp is broken (item 4), so 'no recording' proves nothing." },
        { field: "reliability", q: "How reliable is evidence item 2?",
          options: [
            "Fully reliable in every respect, because it is first-hand and was written on the same day, so both her facts and her explanation of the cause can be accepted.",
            "Unreliable, because Priti made mistakes on the day: she restarted the gateway and filmed the screen, so nothing in her statement can be trusted. Her account of the phone calls and of what Mrs Achebe said is also second-hand, so the whole statement should be left out of the analysis.",
            "Mostly reliable for what she saw and did, since it is first-hand and written soon after. But her explanation (a 'fault') was wrong, and her CCTV times rely on a clock that is one hour out.",
            "Reliability can't be judged, because the statement wasn't checked by the police and Priti isn't trained in forensics, so it has no value as evidence."],
          a: 2, why: "Separate facts observed from opinions, and name the specific weakness. Making procedural mistakes doesn't make a witness's observations false." }
      ]
    },
    {
      item: 3,
      clues: [
        { q: "Find the row that shows the admin page was used from OUTSIDE the BSC network.", a: "| 07/11 | 01:58 | Admin page | Login success |", why: "81.94.203.17 is not in BSC's range (192.168.10.x, item 5) and isn't BSC's own public IP (86.12.77.140). The login came from the internet, through the port forward." },
        { q: "Find the row suggesting customers' personal data may have been taken.", a: "Export: customer list", why: "The admin page holds names, phone numbers, emails and PINs (item 4). This turns a theft into a possible personal data breach. The policy says tell the Owner the same day, and UK GDPR may require a report to the ICO within 72 hours." },
        { q: "Find a row that IS a phantom unlock, as described in the LockLink bulletin (item 4).", a: "| 07/11 | 00:41 | Unit 19 | Unlock | SYS |", why: "Phantom events are method SYS, no user, unlock and lock in the same minute (item 4). The unit 37/52/88 events are ADMIN-OVR by 'installer' over several minutes, so they are not phantom." },
        { q: "Find the row showing the investigation itself changed the evidence source.", a: "Memory log cleared", why: "The gateway restart at 10:05 cleared the memory log. The cloud copy survived only because it syncs every hour." }
      ],
      mcq: [
        { field: "method", q: "Which is the strongest 'Method of acquiring the evidence' entry for evidence item 3?",
          options: [
            "Copied from the lock gateway's own memory by Priti Sandhu at 09:47 on Saturday 7 November, using the office account, before she restarted the gateway. It is the original log, not a copy, which is why it includes the source IP address of every admin login and the full list of pages that were used after each login.",
            "Downloaded by Owen Pryce from the LockLink cloud portal at 11:50 on Monday 9 November using the office account, exported as CSV and printed. It's the hourly copy the gateway sends to the portal, not the gateway's own log. No hash was recorded.",
            "Recovered by Owen Pryce from the office PC's browser history on Monday, which shows every page Priti viewed on the LockLink portal on Saturday morning.",
            "Supplied by LockLink Systems directly to the police, with a hash value and a signed chain of custody record, after BSC reported the incident on Saturday."],
          a: 1, why: "Read the note under the heading: who (Owen), when (Monday 11:50), how (portal, CSV, printed), and what it is (an hourly copy). Saying what wasn't done (no hash) shows forensic understanding." },
        { field: "reliability", q: "How reliable is evidence item 3?",
          options: [
            "Unreliable, because the gateway has the phantom unlock fault, so none of the events in the log can be trusted, including the logins and overrides.",
            "Fully reliable and complete. It records every action taken on the admin page, including which pages were viewed and which device was used, so nothing is missing. Because it is held by LockLink rather than BSC, it is also independent, and the times are in local time, so they match the CCTV exactly without any correction.",
            "Unreliable, because it is a printout made two days later, and printouts can't be used as evidence in a forensic investigation.",
            "Highly reliable for timings and accounts: it was generated automatically and is held by a third party (LockLink). Limits: it's a copy, times are UTC (the same as GMT in November), and it doesn't show which pages or device were used after the login."],
          a: 3, why: "Automated logs held off-site are usually strong evidence. Always state their limits. The phantom fault only affects SYS events, and the page-by-page web access log was the one that was lost." },
        { field: "conclusion", q: "Which conclusion does item 3 best support?",
          options: [
            "A former customer opened the gate with PIN C-0611 at 02:09 and then opened units 37, 52 and 88 with the same PIN, which is why no damage was found. The 'installer' entries show the gateway recording the PIN override under its default account, which is how LockLink's system logs PIN unlocks overnight.",
            "The units were opened by the phantom unlock fault, which is shown by the SYS events for units 19 and 104 on the same night.",
            "Someone logged in to the admin page from the internet as 'installer' at 01:58, exported the customer list, and opened units 37, 52 and 88 by override. Someone also entered with closed PIN C-0611 at 02:09, so a person was on site too.",
            "A member of staff opened the units from the office PC, because the office account was used to log in to the portal on the same day."],
          a: 2, why: "The log shows two separate things: remote admin access AND physical entry. The office login was at 09:47, by Priti, after the event. Overrides came from 'installer', not from a PIN." }
      ]
    },
    {
      item: 4,
      clues: [
        { q: "Find the line that rules out the gate PIN as the way the units were opened.", a: "The locks cannot be opened with the gate PIN", why: "The PIN explains getting onto the site, not opening units. That alone sinks Glen's conclusion." },
        { q: "Find the row showing the weakness most likely used to log in.", a: "| installer | LockLink engineers | Set at installation", why: "The same password since 2023, with full access. It's also printed on a label on the gateway, so anyone who has seen it knows it." },
        { q: "Find the line that explains how someone on the internet could reach the admin page.", a: "This sends any connection from the internet on port 8443", why: "The port forward exposes the admin page to the whole internet. LockLink hadn't used it since May 2025, so it wasn't needed." },
        { q: "Find the line showing BSC already had a fix for the weakness and didn't apply it.", a: "Firmware 2.4 fixes this fault and also closes a security weakness", why: "The update was available from September. Not patching is a protection-measure failure for Activity 5." }
      ],
      mcq: [
        { field: "method", q: "Which is the best 'Method of acquiring the evidence' entry for evidence item 4?",
          options: [
            "Technical details of the lock system, apparently put together from LockLink's installation information, the admin page settings and the service bulletin of 14 September 2026. The author and date of the compiled document aren't stated.",
            "A forensic image of the lock gateway taken by Owen Pryce using a write blocker on Saturday morning, before the restart, so the settings shown are exactly as they were during the attack. A hash value was recorded, so it can be shown in court that the image hasn't been changed.",
            "A first-hand witness statement by the LockLink engineer who installed the system, written for the CSIRT on Monday 9 November after the incident was reported to LockLink.",
            "Information downloaded from the LockLink cloud portal by Priti at 09:47 on Saturday, alongside the event log, using the office account."],
          a: 0, why: "When the method isn't stated, say so. That is itself a point about reliability. Nothing in the evidence mentions a write blocker, a LockLink statement or a Saturday download." },
        { field: "detail", q: "Which detail from item 4 most changes the investigation?",
          options: [
            "The admin page locks an account for 5 minutes after 10 failed attempts. This means an attacker couldn't have guessed the password, so the logins in item 3 must have come from BSC staff. Staff know the office and manager passwords, and could have used the installer account from home.",
            "The installer password hasn't changed since 2023, it's printed on the gateway, and the admin page can be reached from the internet with no MFA. Together these explain the 01:58 external 'installer' login in item 3.",
            "The locks are battery powered and controlled by radio, so a flat battery or radio interference could have made three locks open at the same time.",
            "Camera 6 only records when it detects movement, so the lack of footage proves nobody entered corridor C that night."],
          a: 1, why: "The lockout only stops guessing. It doesn't help if the attacker already knows the password. Battery and radio faults don't explain admin overrides by a named account." },
        { field: "conclusion", q: "Which 'Conclusions' entry for item 4 is strongest?",
          options: [
            "Item 4 shows that LockLink is fully to blame for the incident because they set up the port forward and the password, so BSC has no responsibility and no further analysis is needed.",
            "Item 4 shows the system was old and out of date, which is why it was attacked. Replacing the whole lock system is the only conclusion that can be drawn from it.",
            "Item 4 shows that only LockLink engineers knew the installer password, so the attack must have been carried out by a LockLink employee working remotely. LockLink set up the port forward, chose the password and last used remote access in May 2025, so they had the means and the knowledge, and the external IP must be a LockLink address.",
            "Item 4 shows the most likely route: someone who knew the unchanged installer password (printed on the gateway, or leaked) logged in remotely through the port forward. It also rules out the PIN as the unlock method, and shows the 37/52/88 events don't fit the phantom pattern."],
          a: 3, why: "Link item 4 to items 1 and 3, and say what it rules in and out. The password label means more people than LockLink could know it, so blaming one person or company goes beyond the evidence." }
      ]
    },
    {
      item: 5,
      clues: [
        { q: "Find the line showing a second route to the admin page from inside, apart from the internet.", a: "There are no VLANs, so every device can reach every other device", why: "Anyone on the customer Wi-Fi (password on the wall, signal in the car park) can reach the gateway. That didn't happen here, since the login came from an external IP, but it's a weakness to raise in Activity 5." },
        { q: "Find the line that proves 81.94.203.17 is not BSC's own internet address.", a: "public (internet) IP address is 86.12.77.140", why: "If the login had come from BSC's own connection, the source would show as an internal address or as 86.12.77.140. 81.94.203.17 is somewhere else." },
        { q: "Find the line showing when the diagram was drawn, which affects how far you can trust it.", a: "before the remedial actions were carried out", why: "It shows the network as it was at the time of the incident, which is what you need." }
      ],
      mcq: [
        { field: "reliability", q: "How reliable is the network diagram?",
          options: [
            "Generally reliable: drawn by the IT contractor who knows the network, and dated before the changes. But it was drawn after the incident from inspection, not from an automated scan, so it may miss devices or rules.",
            "Fully reliable, because network diagrams are generated automatically by the router and always show every device and setting exactly as they are.",
            "Unreliable, because it was drawn by an outside contractor rather than by BSC staff, who would know the network better.",
            "Unreliable, because it was drawn after the remedial actions, so it shows the fixed network rather than the network at the time of the incident. Owen had already removed the port forward and changed the passwords, so the diagram can't be used to explain how the attacker got in."],
          a: 0, why: "Say who drew it, when, and how it was made. The note says it was drawn BEFORE the remedial actions, so the last option misreads the evidence." },
        { field: "conclusion", q: "Which conclusion does item 5 support?",
          options: [
            "The customer Wi-Fi was the route used, because its password is on the wall and the signal reaches the car park, where the attacker could have parked. With no VLANs, a phone on BSC-Customers can reach the gateway's admin page, and the attacker was clearly on site at 02:09, so this is the most likely route.",
            "The port forward put the admin page directly on the internet, which fits the external 01:58 login in item 3. The flat network and customer Wi-Fi are a second weakness that wasn't used this time but should be fixed.",
            "The office PC was the route used, because it's on the same switch as the lock gateway and has the address 192.168.10.21.",
            "The diagram shows the network was secure, because all Wi-Fi uses WPA2 and there is a firewall in the router, so the attack can't have come over the network."],
          a: 1, why: "A customer Wi-Fi login would show a 192.168.10.x source, not 81.94.203.17. Separate what caused this incident from other weaknesses you notice: both earn credit, in different activities." }
      ]
    }
  ],

  /* ---------------- ALTERNATIVES (balanced consideration) ---------------- */
  alternatives: [
    { cause: "The 'phantom unlock' firmware fault", verdict: "no",
      for: "The gateway is on firmware 2.1, and phantom events do happen on this site (unit 19 at 00:41, unit 104 at 05:17).",
      against: "Phantom events are SYS with no user, in the same minute (item 4). Units 37, 52 and 88 were ADMIN-OVR by 'installer', over several minutes. Goods were actually stolen, and CCTV shows someone leaving with a bike." },
    { cause: "A former customer acting alone with their old gate PIN", verdict: "partly",
      for: "PIN 441726 (closed account C-0611) opened the gate at 02:09. The customer used to rent unit 61 on corridor B and would know the layout.",
      against: "A PIN can't open unit locks (item 4). The units were opened by admin override from an external IP. The PIN explains physical entry only, unless the former customer also had the installer password." },
    { cause: "A member of staff (insider)", verdict: "partly",
      for: "Staff could have seen the installer password on the gateway label, and they know how the admin page works.",
      against: "The office PC wasn't used overnight (last log-off Fri 18:02), and the login came from an external IP, not the office. An insider at home can't be ruled out. Nothing in the evidence points to a named member of staff." },
    { cause: "Remote attacker using the unchanged installer password through the port forward", verdict: "yes",
      for: "01:58 login as 'installer' from 81.94.203.17 (external). Port 8443 forwarded to the admin page. Password unchanged since 2023 and printed on the gateway. No MFA. Customer list exported. Overrides match the CCTV once the clock is corrected.",
      against: "We can't see who 81.94.203.17 belongs to, and the web access log that might have shown more was destroyed. Someone also had to be on site to take goods, so it was either one person (logging in from a phone) or two working together." },
    { cause: "Someone on the customer Wi-Fi in the car park", verdict: "no",
      for: "The customer Wi-Fi reaches the car park, the password is on the lounge wall, and there are no VLANs, so the gateway could be reached from it.",
      against: "A login from the customer Wi-Fi would show an internal 192.168.10.x address. The source was 81.94.203.17, which is external. It's a real weakness, but not the route used this time." }
  ],
  overall: {
    q: "Which overall conclusion would reach Band 4 for Activity 4?",
    options: [
      "The most probable cause is a former customer, account C-0611, who used their old PIN at 02:09 to get on site. Because the locks showed no damage, they must have opened units 37, 52 and 88 with the same PIN. The phantom fault may have helped. The insider and remote access explanations aren't supported because the office PC wasn't used.",
      "The most probable cause is the phantom unlock fault on firmware 2.1, which opened units 37, 52 and 88. A thief who happened to be on site with an old PIN took advantage. This is supported by the fault stopping after the restart at 10:05, and by SYS events on units 19 and 104.",
      "The most probable cause is remote access to the lock admin page using the installer account, whose password hadn't changed since 2023, was printed on the gateway, and was exposed to the internet by the port forward (items 3, 4, 5). Someone was also on site using closed PIN C-0611 (item 3), which fits the corrected CCTV (item 2). The phantom fault doesn't fit the event pattern, the PIN can't open locks, and an insider can't be fully ruled out. The customer list export means a personal data breach is likely. Certainty is limited because the gateway's web access log was destroyed by the restart.",
      "The most probable cause is a member of staff, because the installer password was printed on the gateway in the comms cupboard and only staff can get into the comms cupboard. They must have logged in from home and opened the units. A new firewall and better staff vetting would stop this happening again. The phantom fault can be ruled out because goods were stolen. The former customer's PIN only shows that the staff member may have used an old PIN to make it look like an outsider. The external IP address is probably the staff member's home broadband, which fits with the office PC not being used. The CCTV face can't be seen, so it doesn't rule anyone out, and no customer data was involved."
    ],
    a: 2,
    why: "Band 4 needs a conclusion that is 'convincing and fully supported, with a balanced consideration of alternative possibilities'. Name the evidence for it, say why the alternatives are weaker, and say what limits your certainty. The other options each ignore a key line: PINs can't open locks, phantom events are SYS only, and the external IP doesn't prove an insider."
  },

  /* ---------------- ACTIVITY 5: policy vs what happened ---------------- */
  breaches: [
    { did: "Priti emailed Glen at 11:40 instead of phoning, and he didn't read it until Sunday 18:30.", rule: "Outside working hours, staff must phone the Site Manager on the duty mobile", area: "adherence" },
    { did: "Owen, the IT contractor, wasn't contacted until Monday 08:30, and joined the CSIRT late by phone.", rule: "BSC's IT contractor.", area: "adherence" },
    { did: "BSC didn't report the theft to the police or hand over CCTV. It left it to Mrs Achebe.", rule: "the Site Manager must report it to the police and give the police any CCTV footage", area: "adherence" },
    { did: "The customers of units 37 and 88 were emailed on Monday, two days later.", rule: "The Site Manager must contact the customer of the unit on the same day.", area: "adherence" },
    { did: "The customer list was exported at 02:03, but nobody investigated what data was taken.", rule: "The CSIRT must find out exactly what data was taken and when.", area: "adherence" }
  ],
  areas: [
    { key: "adherence", name: "Adherence to forensic procedures", q: "Which improvement best addresses how well staff FOLLOWED forensic procedure in this incident?",
      options: [
        "Install antivirus software on the lock gateway and the office PC, and run a full scan every night. This would detect attackers before they could use the admin page, so evidence would not need to be collected.",
        "Train staff never to restart, switch off or 'fix' a device that may have been attacked. They should unplug it from the network if needed, phone the duty mobile, and wait for the IT contractor to capture volatile evidence such as the gateway's memory log. That log would have shown which device used the admin page.",
        "Tell staff to be more careful in future when dealing with incidents, and remind them at the next team meeting that the policy exists and that they should read it when something goes wrong.",
        "Make Priti responsible for all future investigations, so she gains experience, and ask her to restart devices sooner next time so the fault is cleared faster and customers are less worried."],
      a: 1, why: "Be specific: what to do, what not to do, and how it would have changed this incident. 'Be more careful' is Band 1. Antivirus is a protection measure, not adherence to procedure." },
    { key: "procedure", name: "Forensic procedure and protection measures", q: "Which pair of improvements is strongest for this incident?",
      options: [
        "Remove the port forward and give LockLink a VPN with MFA, switched on only when needed. Change the installer password, remove the label, and install firmware 2.4. Together these close the exact route used, and LockLink can still support the system.",
        "Make customers use longer gate PINs of at least ten digits, and add a second keypad inside the building, so that a former customer could not guess or reuse a PIN to get onto the site at night. Longer PINs are much harder to guess.",
        "Block all internet access to and from the BSC network so that no attacker can ever reach any device, and ask LockLink engineers to visit the site in person whenever there is a fault.",
        "Add more CCTV cameras to every corridor and employ a night security guard, so that any intruder is seen and stopped, which removes the need to change the lock system settings."],
      a: 0, why: "Link each measure to the route the attacker used, and keep the business working (LockLink still needs access). Longer PINs don't help, because a PIN can't open units. Blocking the internet breaks the cloud portal and app alerts." },
    { key: "documentation", name: "Security documentation", q: "Which documentation change would most help prevent a repeat?",
      options: [
        "Rewrite the policy to be much longer and more detailed, and ask every member of staff to sign to say they have read it, so the business is legally protected if it happens again. Add a section saying that staff who don't follow it will be disciplined, which will make sure everyone follows the reporting rules next time.",
        "Change the review period from every year to every five years, so the policy stays the same and staff don't get confused by frequent changes.",
        "Add an evidence preservation section (no restarts, CCTV export within 24 hours with a hash and chain of custody record, NVR clock checks), a personal data breach section (tell the Owner, decide on an ICO report within 72 hours under UK GDPR), and an account closure procedure that deletes gate PINs the same day.",
        "Remove the requirement for staff to phone the Site Manager outside working hours, because email is quicker and gives a written record, which is what the CSIRT needs."],
      a: 2, why: "This incident exposed gaps in the current policy. Name the missing sections and say how each closes a gap. Email didn't give a quicker record here: it delayed the response by 31 hours." }
  ],

  /* ---------------- WRITE-UP + SELF-MARK ---------------- */
  write4: {
    item: 3,
    prompt: "Write the full Activity 4 template entry for evidence item 3 (the lock system event log). Use all four headings.",
    model: [
      "Method of acquiring the evidence: Downloaded by Owen Pryce of ByteSure IT from the LockLink cloud portal at 11:50 on Monday 9 November, using the office account. Exported as CSV and printed. It is the hourly copy sent by the gateway, not the gateway's own log, which had been cleared by the restart at 10:05 on Saturday. No hash value or chain of custody record was made, so we can't prove the printout matches the portal.",
      "Evidence detail: At 01:58 there was a successful admin login as 'installer' from 81.94.203.17. This is not a BSC address (item 5: LAN 192.168.10.x, public 86.12.77.140), so it came from the internet through the port forward on 8443 (items 4, 5). At 02:03 the customer list was exported. At 02:09 the gate was opened with PIN C-0611, an account closed in August. Units 37 (02:14–02:22), 52 (02:16–02:27) and 88 (02:29–02:31) were opened by admin override by 'installer'. There was a logout at 02:44. Unit 19 (00:41) and unit 104 (05:17) are SYS unlock/lock pairs in the same minute, which matches the phantom fault in bulletin LL-0923. The 37/52/88 events do not.",
      "Evidence reliability: High for times and accounts. It was generated automatically and held by a third party, so it is unlikely to have been altered by anyone at BSC. Limits: it is a copy, it can't show which device or pages were used after the login (that log was destroyed), and times are UTC. In November UTC is the same as GMT, which lets it be lined up with the CCTV once the NVR's one-hour error is corrected.",
      "Conclusions: The units weren't opened by the phantom fault or by the PIN. They were opened remotely by someone logged in as 'installer' from the internet, while a person was on site having entered with a closed customer's PIN. The customer list export means personal data was probably taken. Whether one person or two were involved can't be decided from this item alone."
    ],
    checks: [
      "I said WHO obtained it, WHEN and HOW (portal, CSV, account used)",
      "I said what was NOT done (no hash / chain of custody)",
      "I quoted specific times, accounts and the external IP",
      "I linked this item to at least two other items",
      "I separated phantom events from the real overrides",
      "I gave a reliability judgement with reasons AND limits",
      "My conclusion says what the item proves and what it can't"
    ]
  },
  write5: {
    prompt: "Write one Activity 5 section: 'Adherence to forensic procedures'. Give at least three weaknesses, each with an improvement and how it prevents a repeat.",
    model: [
      "Reporting: Priti emailed rather than phoning the duty mobile, against policy. Glen didn't know for 31 hours, and the IT contractor wasn't called until Monday. Improvement: put the duty mobile number on the reception desk and the call sheet, and train staff that phoning is required even on a manager's day off. This would have got Owen on site on Saturday while the evidence still existed.",
      "Volatile evidence: Priti restarted the gateway, which wiped the web access log that would have shown which device used the admin page. Improvement: a 'do not touch' rule. Don't restart or switch off a suspected device. If it must be stopped, unplug the network cable instead, and wait for the IT contractor to capture memory logs. This keeps the most volatile evidence first.",
      "Handling of copies: The CCTV was filmed on a personal phone, and the official export was taken off site on an unencrypted USB stick with no hash or chain of custody form. Improvement: export using the NVR's own export function onto an encrypted BSC drive, record a SHA-256 hash and a chain of custody entry each time it changes hands, and keep it locked in the office safe. This makes the footage usable by the police and shows it hasn't been altered.",
      "Police and customers: BSC didn't report the theft or give the CCTV to the police, and the other two customers were told two days late, both against policy. Improvement: a checklist in the policy with deadlines (same day). This means the police get evidence before it's overwritten after 72 hours, and customers can check for losses quickly."
    ],
    checks: [
      "Each weakness is specific to THIS incident (names, times, actions)",
      "Each weakness links to the policy, or a gap in it",
      "Each improvement says exactly what to do",
      "Each improvement explains HOW it prevents a repeat",
      "I covered volatile evidence and the order of collection",
      "I covered chain of custody / hashing of copies",
      "I used correct technical terms throughout"
    ]
  }
});
