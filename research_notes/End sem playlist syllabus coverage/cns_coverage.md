# CNS (Cryptography & Network Security) playlist vs VIT Pune syllabus: coverage audit for the end-semester theory exam

Scope: course id `cns` in `courses.js` (modules cns-u1 to cns-u4, 55 + 37 + 24 + 15 = 131 lectures, checked against the file). Lecture numbers below are 1-based positions inside each module's `lectures` array. Audit date: 2026-11-29.

## What is the official VIT Pune syllabus for this course?

### Takeaway
The app's four module titles match the topic headings of **CS3220: Cyber Security** (4 credits) in VIT Pune's *Structure & Syllabus, B.Tech. (Computer Engineering), With Effect from Academic Year 2024-25* (pages 103-109). The matches are Information Security, Network Security, Cyber Attacks and Penetration Testing, and Physical Security and Forensics. That section also carries Cloud Security, Role of AI and Introduction to Blockchain. The playlist's niche picks (nonce, S-DES, S-AES, CPTED, MQTT/CoAP, RTO/RPO/MTPD, ISO 22301, SAST/DAST/IAST, DevSecOps) follow this document line by line, so it is almost certainly the source. Note that the course is officially named "Cyber Security", not "Cryptography & Network Security", and its Section 2 also includes **Digital Forensics** and **Blockchain**. The playlist leaves both out.

### Cited Findings
- The document's title page reads "Vishwakarma Institute of Technology ... Structure & Syllabus B.Tech. (Computer Engineering) With Effect from Academic Year 2024-25, Prepared by Board of Studies in Computer Engineering" — [VIT CE Syllabus AY2024-25](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- **CS3220 Cyber Security**: 4 credits, Theory 2 h/week, Tutorial 1 h/week, Lab 2 h/week. Prerequisite: Computer Networks. Assessment includes "Theory: End Semester Examination (Written): 60 Marks converted to 30 Marks", plus Lab CA, Course Project, Presentation and Comprehensive Viva — [same PDF, pp.103-108](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- **Section 1, "Information security"** (verbatim topics): Key Security Properties (Confidentiality, Integrity, Availability). Risk Management (governance policies, frameworks, laws, regulations, guidelines, compliance). Symmetric Key Cryptography (role of random numbers and nonce, importance of prime numbers, GCD, Euclid's Algorithm, Extended Euclid's algorithm). DES (block cipher, stream cipher, Feistel structure, block cipher modes, S-DES, attacks on DES, S-AES, AES). Public Key Cryptography (RSA algorithm, key generation, attacks on RSA). ECC (elliptic curves over real numbers and Zp, elliptic curve arithmetic) — [same PDF, p.103](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- **Section 1, "Network Security"**: Certificates and Hashing (properties of hash functions, HASH + SALT, hashing algorithms SHA1, SHA2). Authentication and Authorization (network access control: SHA-512, Kerberos, multifactor authentication). Transport-Level Security (web security considerations, SSL, TLS, HTTPS, SSH, IPSec). Application Security (security by design, writing secure code, SAST, DAST, IAST, Integrated Security in DevOps, OWASP, Application Security Services) — [same PDF, pp.103-104](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- **Section 2, "Cyber Attacks and Penetration Testing (06 Hours)"**: Cyber Ethics (threats, threat modeling, injections, sniffing, types of attacks). Security Vulnerabilities (risk, attack types, countermeasures). Protocol Vulnerabilities (DoS and DDoS, session hijacking, ARP spoofing). Software Vulnerabilities (phishing, buffer overflow, XSS, ransomware, SYN-flooding, SQL-injection, DNS poisoning). Penetration Testing (difference from automated vulnerability scans, objectives and limitations of a pen test, scoping and planning, executing pen tests and managing findings). Introduction to SDL and merging security into SDLC — [same PDF, p.104](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- **Section 2, "Physical Security and Forensics (04 Hours)"**: Physical Security (physical access types, CPTED). IoT Security (definitions of OT, IoT, IIoT and ICS; MQTT and CoAP). Business Continuity (RTP/RPO, RTO, MTPD, ISO 22301, importance, BCMS vs DRMS, risk management, testing, maintenance, Operational Resilience). **Digital Forensics** (introduction, data recovery, OS forensics, email crimes and violations, cyber forensics). **Cloud Security** (principles, threats and risks, importance of security measures, solutions). **Role of AI in Cyber Security** (integration, challenges and opportunities). **Introduction to Blockchain** (decentralized systems and DLT, hash, Merkle tree; public and private blockchains, consensus types; smart contracts, Solidity, EVM and gas, Remix, Truffle) — [same PDF, pp.104-105](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- **Tutorials** (these hint at likely numericals): mathematical background (modulo arithmetic, GCD/Euclid, Groups, Rings, Fields, Polynomial Field), Chinese remainder theorem, Diffie-Hellman (algorithm, protocol, attack), ECC over Diffie-Hellman, certificates and hashing. **Practicals**: S-DES, S-AES, RSA, ECC-DH, SHA — [same PDF, p.105](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- Textbooks: Stallings, *Cryptography and Network Security* 6e. Menezes, *Network Security and Cryptography*. Meeuwisse, *Cybersecurity for Beginners*. Choudhari et al., *Blockchain for Enterprise Application Developers* — [same PDF, p.109](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)
- Other VIT Pune documents checked do **not** match the four-unit structure:
  - B.Tech IT 2026-27, IT3233B Network Security, has six sections that include Security Analytics/ML — [VIT IT Syllabus 31-Jul-2026](https://www.vit.edu/IT/wp-content/uploads/2026/08/Final-IT-Syllabus_31-July-2026.pdf)
  - The same IT PDF has a separate 6-unit elective (Introduction, Private key, Public key, Authentication, Security applications, Cyber Security) — [same](https://www.vit.edu/IT/wp-content/uploads/2026/08/Final-IT-Syllabus_31-July-2026.pdf)
  - The CE (Software Engineering) Double Minor in Network Security (AY 2025-26) splits the material into separate Information Security, Network Security and Cyber Defense courses — [VIT Double Minor Syllabus](https://www.vit.edu/CE-Software-Engineering/wp-content/uploads/2026/01/Double-Minor-Syllabus.pdf)

### Inferences
- The target is CS3220 Cyber Security in the Computer Engineering curriculum (probably TY). In the audit, the app's U4 "Network And Physical Security" stands for the whole tail of Section 2: Physical Security & Forensics, Cloud Security, AI in Cyber Security and Blockchain.
- **Classical ciphers (Caesar, Playfair, Hill) and MD5 are not in CS3220.** Their absence from the playlist is not a gap for this exam.
- The written ESE is only 60 marks (scaled to 30), and Section 2 is 10 contact hours in the syllabus. Section 1 (cryptography numericals) probably carries the most marks, but blockchain and forensics can still draw full questions.

### Gaps
- I found no AY 2025-26 or 2026-27 revision of the Computer Engineering syllabus. If CS3220 was revised (for example, blockchain dropped), the U4 gaps below may change. Confirm with the latest CE "Structure & Syllabus" PDF or the course teacher.
- The syllabus PDF gives no unit-wise mark weighting and no question-paper pattern. I found no VIT CS3220 past papers.

## For each subtopic: which lecture covers it, and how well?

### Takeaway
Units 1-3 are well covered: almost every syllabus line maps to at least one lecture, and every major numerical in Unit 1 has a worked example. The weak spots are ECC over Zp arithmetic (no point-addition or point-doubling numerical), SHA-2/SHA-512 (one 1:56 clip), Kerberos depth, security-by-design/secure coding, cyber ethics, and pen-test scoping. **Unit 4 does not cover its essence**: Digital Forensics and Blockchain, both explicit syllabus blocks, have **zero** lectures.

### Cited Findings
(The syllabus text is from the [VIT CE Syllabus AY2024-25, CS3220](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf). Lecture mapping is from `courses.js`, read directly.)

#### U1 Information Security (cns-u1, 55 lectures)
| Syllabus subtopic | Lecture(s) (cns-u1 #: title) | Coverage |
|---|---|---|
| CIA / key security properties | #1 Security Goals CIA; #2 Elements of Info Security; #3 Security Policy | Full |
| Risk mgmt: governance, frameworks, laws, regulations, compliance | #52 InfoSec governance & Risk Management (4:57); #53 What is GRC (8:43) | Partial (short, generic; no named laws/frameworks) |
| Random numbers & nonce | #54 What is a nonce? (2:32); #55 Randomness in Cryptography (18:31) | Full |
| Importance of prime numbers | Implicit in #17 Euler totient, #18 Euler, #19 Fermat, #20-22 RSA | Partial (no dedicated video; acceptable) |
| Modular arithmetic | #15, #16 Modular Arithmetic 1-2; #43 Modulus of a negative number | Full |
| GCD, Euclid, Extended Euclid, inverse | #31 Euclid; #32 Euclid numericals; #33 Extended Euclid; #34 Multiplicative inverse | Full (worked numericals) |
| Groups, Rings, Fields, Polynomial field (tutorial) | #45 Algebraic Structures (Bhava Veda); #46 Rings, Fields & Finite Fields (Neso) | Partial (no GF(2^n) polynomial arithmetic example) |
| CRT (tutorial) | #44 CRT with numerical | Full |
| Symmetric vs asymmetric basics | #4, #5, #6 | Full |
| Block cipher, stream cipher | #7 Stream Cipher; #8 Block Cipher; #50 RC4 numerical | Full |
| Feistel structure | #14 Feistel Cipher | Full |
| Block cipher modes | #9 ECB; #10 CBC; #11 CFB; #12 OFB; #13 CTR | Full |
| DES | #23-26 DES parts 1-4 | Full |
| S-DES | #47 S-DES key generation (solved); #48 S-DES encryption | Full |
| Attacks on DES | #37 2DES & meet-in-the-middle; #38 3DES; #39 DES weaknesses; #40 avalanche / completeness | Full |
| Confusion and diffusion | #41 Shannon confusion and diffusion | Full |
| S-AES | #49 S-AES example (39:27) | Full (worked) |
| AES | #27-30 AES parts 1-4; #42 AES vs DES | Full |
| Euler / Fermat theorems | #17, #18, #19 | Full (with examples) |
| RSA algorithm and key generation | #20-22 RSA parts 1-3 (solved) | Full (worked numericals) |
| Attacks on RSA | #51 Attacks on RSA | Full |
| Diffie-Hellman (tutorial) | #35 Diffie-Hellman (15:25) | Full |
| ECC over reals and Zp; EC arithmetic | #36 ECC (Abhishek Sharma, 14:32) | **Partial** (no point-addition, point-doubling or point-finding numerical over Zp) |
| ECC over Diffie-Hellman (tutorial/practical) | none dedicated | **Partial/Missing** |

**U1 essence verdict:** Covered. All standard numericals (Euclid/EEA, inverse, CRT, Euler/Fermat, RSA, DH, S-DES, S-AES, RC4) have worked examples. Two remaining holes: an ECC point arithmetic numerical over Zp, and ECDH.

#### U2 Network Security (cns-u2, 37 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| Hash function properties | #21 Hash Functions (Abhishek Sharma); #30 Hash function (Technical Haroon) | Full |
| HASH + SALT | #31 Salt vs Nonce; #30 (password hashing) | Full |
| SHA-1 | #15, #16 SHA-1 parts 1-2 | Full |
| SHA-2 / SHA-512 | #32 SHA-512 (Pooja Patel, **1:56**) | **Partial** (too short for a 10-mark "explain SHA-512" answer) |
| MAC / message authentication | #19 MAC; #20 Authentication functions | Full |
| Certificates, PKI, X.509 | #26 Digital Certificate, PKI, CA; #27 X.509 | Full |
| Digital signatures | #1 Basics of DS; #22 Digital signature; #23 DS using RSA | Full |
| Kerberos | #25 Kerberos (Perfect Computer Engineer, 6:43) | **Partial** (no step-by-step V4 message exchange: AS/TGS/server tickets) |
| MFA | #34 MFA/2FA; #33 Authentication & Access Control | Full |
| Web security considerations | #17 Basics of Network Security; #18 Network Security Model | Partial (generic) |
| SSL | #9 SSL stack; #10 Record; #11 Handshake; #12 Alert | Full |
| TLS / HTTPS | #28 Working of TLS; #29 HTTPS & TLS | Full |
| SSH | #24 SSH | Full |
| IPSec | #2 Architecture; #3 SA; #4 Modes; #5-6 AH; #7-8 ESP | Full |
| Security by design, writing secure code | none | **Missing** |
| SAST / DAST / IAST | #35 SAST vs DAST vs IAST vs RASP vs SCA | Full |
| DevSecOps | #36 What is DevSecOps | Full |
| OWASP | #37 OWASP Top 10 | Full |
| Application Security Services | none specific | Partial (vague syllabus line; #35-37 suffice) |
| (Not in syllabus) Firewalls | #13, #14 | Off-syllabus for CS3220 but harmless |

**U2 essence verdict:** Mostly covered. Patch SHA-512, Kerberos and secure coding.

#### U3 Cyber Attacks and Penetration Testing (cns-u3, 24 lectures)
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| Cyber ethics | none | **Missing** |
| Threats, types of attacks | #1 Active/Passive; #2 Active types; #3 Active vs Passive; #6 Security Attacks; #8 OSI-layer attacks | Full |
| Threat modeling | #7 Threat Modeling Explained | Full |
| Injections, sniffing | #18 SQLi demo; #17 Web attacks; #20 Packet Sniffing | Full |
| Risk, attack types, countermeasures | #17 (prevention); #22 VA vs PT | Partial (countermeasures thin) |
| DoS / DDoS | #9; #16; #17 | Full (redundant) |
| Session hijacking | #11 | Full |
| ARP spoofing | #12; #13 | Full |
| Phishing | #14 | Full |
| Buffer overflow | #15; #16 | Full |
| XSS | #19; #17 | Full |
| Ransomware | #5 Malware types | Full |
| SYN flooding | #10 | Full |
| SQL injection | #16; #17; #18 | Full (redundant) |
| DNS poisoning | #13 ARP and DNS Poisoning (Professor Messer, English) | Full |
| Brute force (tutorial) | #4 | Full |
| Pen test vs automated vulnerability scan | #22 VA vs PT | Full |
| Pen test objectives, limitations, scoping and planning, executing, managing findings | #21 What is pen testing / stages; #23 PTES phases (21:38) | **Partial** (no scoping/RoE/limitations treatment; #23 is broken, see below) |
| SDL / security in SDLC | #24 Secure SDLC (28:45) | Full |

**U3 essence verdict:** Covered for attacks. Pen-test methodology is only partly covered. Cyber ethics is missing.

#### U4 Network And Physical Security (cns-u4, 15 lectures), i.e. syllabus "Physical Security and Forensics" + Cloud + AI + Blockchain
| Syllabus subtopic | Lecture(s) | Coverage |
|---|---|---|
| Physical access types | #1 Physical Security of IT Assets, Access Control, CCTV, IDS | Partial (one video; "access types" not explicit) |
| CPTED | #2 What is CPTED? (3:57) | Full (short) |
| OT, IoT, IIoT, ICS definitions | #3 OT Cyber Security: OT, ICS, SCADA | Full |
| MQTT, CoAP | #4 IoT protocols; #5 MQTT; #6 CoAP | Full |
| RTO / RPO / MTPD | #7 RTO, RPO, MTD (3:01) | Full (short) |
| ISO 22301 / BCMS | #8 BCMS Concepts Part 1 (34:04); #9 Mastering BC with ISO 22301 (40:54) | Full (redundant, 75 min) |
| BCMS vs DRMS | #10 BC vs DR (2:17) | Partial |
| BC risk mgmt, testing, maintenance | likely inside #8/#9 (not verified) | Partial |
| Operational resilience | #11 Business Resilience vs Business Continuity | Full |
| **Digital forensics** (intro, data recovery, OS forensics, email crimes, cyber forensics) | none | **Missing** |
| Cloud security principles / key concepts | #12 Cloud Security 5 Pillars; #13 Cloud security design principles | Full |
| Cloud threats and risks; solutions | none dedicated | Partial |
| AI in cyber security; challenges and opportunities | #14 AI in Cybersecurity; #15 Will AI help or hurt | Full |
| **Blockchain** (DLT, hash, Merkle tree, public/private, consensus, smart contracts, Solidity, EVM/gas) | none | **Missing** |

**U4 essence verdict:** **Not covered.** Two of the six syllabus blocks (Digital Forensics, Blockchain) are entirely absent, and cloud threats are thin.

### Inferences
- Numericals check against the problem types in the brief:
  - Worked examples exist for RSA (cns-u1 #20-22), Diffie-Hellman (#35), DES/S-DES (#23-26, #47-48), AES/S-AES (#27-30, #49), Euclid/EEA/inverse/CRT (#31-34, #44), RC4 (#50), digital signature via RSA (cns-u2 #23) and SHA-1 rounds (cns-u2 #15-16).
  - No worked example: ECC point arithmetic over Zp, and SHA-512 round structure.
  - Caesar, Playfair and Hill ciphers are not in CS3220, so they need no videos.

### Gaps
- I did not watch the videos. Coverage depth comes from titles, durations and channel reputation. Whether #8/#9 cover BC testing and maintenance is unverified.

## Which subtopics are missing or partial, and which existing lectures are off-topic, duplicated or low-value?

### Takeaway
There are 6 outright missing blocks: Digital Forensics, Blockchain, Cyber Ethics, Security-by-design/secure coding, ECC-DH, and ECC Zp numericals. There are about 7 partials. U1's 55 lectures are not seriously bloated, because most of the bulk is necessary numericals. The real redundancy is in U3 (DoS ×3, SQLi ×3) and U4 (two ISO 22301 videos totalling ~75 min). One U3 video (cns-u3 #23) fails the YouTube oEmbed check (HTTP 401) and has an empty channel field.

### Cited Findings
- `courses.js` checks: all 131 existing lecture IDs were tested against `https://www.youtube.com/oembed`. 130 returned HTTP 200. **cns-u3 #23 `NMXJju577S4` "Phases of Penetration Testing by PTES" returned HTTP 401**, which usually means the video is private or embedding is disabled, so it likely won't play inside the app. It also has `channel: ""`. Source: direct oEmbed checks run on 2026-11-29.
- Syllabus items with no lecture: Digital Forensics; Blockchain (DLT, Merkle tree, consensus, smart contracts, Solidity); Cyber Ethics; security by design / writing secure code — [VIT CE Syllabus AY2024-25, CS3220](https://www.vit.edu/computer/wp-content/uploads/2024/11/Syllabus_CS_AY2024_25.pdf)

### Inferences
Redundancy and low-value flags (candidates to drop or demote, not mandatory):
- **cns-u1**
  - #15, #16 and #43 are three modular-arithmetic videos. Keep all three only if time allows.
  - #45 (Bhava Veda, 5-min animated) overlaps #46 (Neso). #45 is low-value.
  - #55 "Randomness in Cryptography" (18:31, generic "Cryptography" channel) is deeper than the one-line syllabus item and could be dropped, since #54 covers nonce.
  - #52 and #53 (governance / GRC) overlap, but both are short.
  - Otherwise U1's size is justified. DES is split across #23-26 (5 Minutes Engineering) and #37-40 (Abhishek Sharma), but these cover different subtopics, not duplicates.
- **cns-u2**
  - #1 overlaps #22 (digital signature basics).
  - #30 (Technical Haroon) overlaps #21 (Abhishek Sharma hash functions); #30 is the lower-value one.
  - #28 and #29 partially repeat #9-12.
  - #13 and #14 (firewalls) are not in the CS3220 syllabus, so they are off-syllabus but cheap.
  - #32 SHA-512 (1:56) is too thin to count as coverage.
- **cns-u3**
  - DoS/DDoS appears in #9, #16 and #17; SQLi in #16, #17 and #18. #16 (Edu Desire, 23:46) is a broad combined video that makes #9 and #18 near-duplicates.
  - #8 "OSI Model ke Sabhi Attacks" (15:07) is a broad overview with moderate value.
  - #23 is broken or unembeddable and should be replaced.
- **cns-u4**
  - #8 (34:04) and #9 (40:54) are both ISO 22301 deep dives from the same channel. One is enough for a 4-hour unit, so drop #9 or #8.
  - #14 and #15 are two IBM AI videos; fine, since both are short.

### Gaps
- I could not confirm whether `NMXJju577S4` is private or only has embedding disabled, because oEmbed returns 401 in both cases.

## Recommended additions (verified YouTube videos)

### Takeaway
26 verified videos fill every Missing/Partial gap. Each was confirmed via the YouTube oEmbed endpoint on 2026-11-29, and the exact title and author_name returned are recorded below. The biggest additions are a 6-video Blockchain block and a 5-video Digital Forensics block, both at the end of cns-u4.

### Cited Findings
Each video was verified with `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ID`, and titles and channels are copied exactly from the response. Search candidates came from YouTube search results.
- ECC point arithmetic numerical: [NTztut15D2E](https://www.youtube.com/watch?v=NTztut15D2E) "Elliptic Curve #3: Example of Point Doubling and Point Addition" (Advanced Maths). [whzszVIi0qo](https://www.youtube.com/watch?v=whzszVIi0qo) "Elliptic Curve Cryptography | Finding Points | Solved Example" (Sigma Solver).
- ECC as used in SPPU-pattern exams, including ECC key exchange context: [z0bGaajdp2A](https://www.youtube.com/watch?v=z0bGaajdp2A) "ECC Most Important Topic 🔥 | Elliptic Curve Cryptography | SPPU Blockchain Technology" (ANISH PHATAKE). Fit for ECDH is assumed from the title only.
- Kerberos depth: [i3uMwpjpca8](https://www.youtube.com/watch?v=i3uMwpjpca8) "Kerberos Version 4 message exchange in cryptography" (Chirag Bhalodia). [X1TUCeRVv5k](https://www.youtube.com/watch?v=X1TUCeRVv5k) "Kerberos in Hindi – Network Authentication Protocol, KDC, AS, TGS" (Easy Engineering Classes).
- SHA-512: [qZ1eleFWNnU](https://www.youtube.com/watch?v=qZ1eleFWNnU) "SHA-512 Hash Algorithm Explained | Secure Hash Algorithm | Cryptography Tutorial" (Dr Shanti Verma Lectures, 9:50).
- Security by design / secure code: [3l8GwLv2f3E](https://www.youtube.com/watch?v=3l8GwLv2f3E) "10 Principles for Secure by Design: Baking Security into Your Systems" (IBM Technology). [pYK802pSufw](https://www.youtube.com/watch?v=pYK802pSufw) "Secure Coding Best Practices | Cybersecurity Interview | Secure Coding Practices | Secure Coding" (CyberPlatter).
- Cyber ethics: [Uava1c51FIw](https://www.youtube.com/watch?v=Uava1c51FIw) "Cyber Ethics | Meaning | Need | Issues |Major Cyber Ethics (Hindi) #cyberethics #cyberlawandethics" (lets understand stop cramming).
- Pen-test scoping, planning, RoE: [RC3WOxJC6KM](https://www.youtube.com/watch?v=RC3WOxJC6KM) "CompTIA PenTest+ 2026 (PT0-003) - Lesson 2: Planning & Scoping: Rules of Engagement" (SecureTechIn). [2Hx8zJJAGLc](https://www.youtube.com/watch?v=2Hx8zJJAGLc) "Penetration Testing Scoping & Rules of Engagement (RoE) Guide #AkannoSecurityLabs" (Akanno Security Labs).
- Physical access / physical controls: [jkoRNz67_eI](https://www.youtube.com/watch?v=jkoRNz67_eI) "Physical Security, Disaster & its Control | Information Security - Kanika Vats" (Kanika Vats).
- BCP vs DRP: [B6lgGs-Z6nU](https://www.youtube.com/watch?v=B6lgGs-Z6nU) "Business Continuity Plan BCP Vs Disaster Recovery Plan DRP" (Luv Johar Free IT Training Videos). [EQN0dCEbVu0](https://www.youtube.com/watch?v=EQN0dCEbVu0) "The Essential Guide to Business Continuity and Disaster Recovery Planning (Hindi)" (Bijay Kumar).
- Digital forensics:
  - [8zxrd6O9QC0](https://www.youtube.com/watch?v=8zxrd6O9QC0) "Digital Forensics Explained: Process, Techniques & Tools in 6 Minutes! - Ep.1" (WsCube Cyber Security)
  - [NfV6E8CCaYg](https://www.youtube.com/watch?v=NfV6E8CCaYg) "Process Of Digital Forensics in Hindi | Digital Forensic Lectures In Hindi" (Last moment tuitions)
  - [4oJiBmRqJq4](https://www.youtube.com/watch?v=4oJiBmRqJq4) "File Carving, Metadata & Deleted Data Recovery in Hindi | Digital Forensics Episode 94" (GlobalTech Infosystems)
  - [lfDdrMKyD1o](https://www.youtube.com/watch?v=lfDdrMKyD1o) "How File Systems Work in Digital Forensics Investigations Ep 6" (WsCube Cyber Security)
  - [IuBLnSEUGCk](https://www.youtube.com/watch?v=IuBLnSEUGCk) "Email Forensics Explained in 5 Minutes | Cyber Security & Digital Forensics I GTU DIPLOMA SEM 6" (Guptasmartclasses)
- Cloud threats: [SMMemzKTF7s](https://www.youtube.com/watch?v=SMMemzKTF7s) "Lec-42 : Cloud Security Threats and Mitigation Strategies" (Gate Smashers). The search listing showed "Lec-41", but oEmbed returns "Lec-42".
- Blockchain:
  - [mfSr-c9sAjI](https://www.youtube.com/watch?v=mfSr-c9sAjI) "Introduction To Blockchain Part-1 Explained in Hindi"
  - [2VWhJgeQiXE](https://www.youtube.com/watch?v=2VWhJgeQiXE) "Types of Blockchain : Public, Private, Hybrid and Consortium Explained in Hindi"
  - [80GC5USD_ds](https://www.youtube.com/watch?v=80GC5USD_ds) "Consensus in Blockchain Explained in Hindi"
  - [-2RJz-_8lbo](https://www.youtube.com/watch?v=-2RJz-_8lbo) "What are Smart Contracts in Blockchain Explained in Hindi"
  - [XZD39fYJ0XI](https://www.youtube.com/watch?v=XZD39fYJ0XI) "What is Solidity Explained in Hindi l Blockchain Series"
  - The five above are all from 5 Minutes Engineering. Merkle tree: [NG-oONGrRoc](https://www.youtube.com/watch?v=NG-oONGrRoc) "Merkle Tree in Blockchain 🔥🔥" (Perfect Computer Engineer).

### Inferences
- Priority order for the theory exam:
  1. Blockchain block and Digital Forensics block (whole syllabus sections with zero coverage)
  2. ECC numericals and SHA-512 (numerical or long-answer prone)
  3. Kerberos V4 exchange
  4. Pen-test scoping, cyber ethics, secure coding, cloud threats, BCP vs DRP, physical security
- Replace the broken cns-u3 #23 (`NMXJju577S4`). The two scoping/RoE videos below sit right after it and also cover the methodology.
- No reputable exam-channel video was found for elliptic-curve Diffie-Hellman specifically. The ANISH PHATAKE video is a title-based best guess, so check it before relying on it.

### Gaps
- No video was found for Truffle/Remix/EVM-gas specifics. These are likely lab-oriented rather than theory-exam topics.
- No dedicated "OS forensics" exam video from a well-known channel was found. lfDdrMKyD1o (file systems) and 4oJiBmRqJq4 (data recovery) are the closest.

### Machine-readable insertion table
Row order matters when several rows share the same `insert_after_lecture_number`: insert them in the listed order. Numbers refer to the **original** positions in `courses.js`.

| module_id | insert_after_lecture_number | video_id | exact_title | channel | gap_it_fills |
|---|---|---|---|---|---|
| cns-u1 | 36 | NTztut15D2E | Elliptic Curve #3: Example of Point Doubling and Point Addition | Advanced Maths | ECC arithmetic numerical (point add/double) |
| cns-u1 | 36 | whzszVIi0qo | Elliptic Curve Cryptography \| Finding Points \| Solved Example | Sigma Solver | ECC over Zp: finding points numerical |
| cns-u1 | 36 | z0bGaajdp2A | ECC Most Important Topic 🔥 \| Elliptic Curve Cryptography \| SPPU Blockchain Technology | ANISH PHATAKE | ECC exam revision / ECC key exchange (tutorial: ECC over DH) |
| cns-u2 | 25 | i3uMwpjpca8 | Kerberos Version 4 message exchange in cryptography | Chirag Bhalodia | Kerberos step-by-step message exchange |
| cns-u2 | 25 | X1TUCeRVv5k | Kerberos in Hindi – Network Authentication Protocol, KDC, AS, TGS | Easy Engineering Classes | Kerberos KDC/AS/TGS explanation |
| cns-u2 | 32 | qZ1eleFWNnU | SHA-512 Hash Algorithm Explained \| Secure Hash Algorithm \| Cryptography Tutorial | Dr Shanti Verma Lectures | SHA-512 / SHA-2 in exam depth |
| cns-u2 | 34 | 3l8GwLv2f3E | 10 Principles for Secure by Design: Baking Security into Your Systems | IBM Technology | Security by design |
| cns-u2 | 34 | pYK802pSufw | Secure Coding Best Practices \| Cybersecurity Interview \| Secure Coding Practices \| Secure Coding | CyberPlatter | Writing secure code |
| cns-u3 | 6 | Uava1c51FIw | Cyber Ethics \| Meaning \| Need \| Issues \|Major Cyber Ethics (Hindi) #cyberethics #cyberlawandethics | lets understand stop cramming | Cyber ethics |
| cns-u3 | 23 | RC3WOxJC6KM | CompTIA PenTest+ 2026 (PT0-003) - Lesson 2: Planning & Scoping: Rules of Engagement | SecureTechIn | Pen-test scoping, planning, RoE, objectives/limitations (also replaces broken #23) |
| cns-u3 | 23 | 2Hx8zJJAGLc | Penetration Testing Scoping & Rules of Engagement (RoE) Guide #AkannoSecurityLabs | Akanno Security Labs | Pen-test scoping quick revision |
| cns-u4 | 1 | jkoRNz67_eI | Physical Security, Disaster & its Control \| Information Security - Kanika Vats | Kanika Vats | Physical access types / physical controls |
| cns-u4 | 10 | B6lgGs-Z6nU | Business Continuity Plan BCP Vs Disaster Recovery Plan DRP | Luv Johar Free IT Training Videos | BCMS vs DRMS |
| cns-u4 | 10 | EQN0dCEbVu0 | The Essential Guide to Business Continuity and Disaster Recovery Planning (Hindi) | Bijay Kumar | BC/DR planning, testing, maintenance |
| cns-u4 | 11 | 8zxrd6O9QC0 | Digital Forensics Explained: Process, Techniques & Tools in 6 Minutes! - Ep.1 | WsCube Cyber Security | Intro to digital forensics |
| cns-u4 | 11 | NfV6E8CCaYg | Process Of Digital Forensics in Hindi \| Digital Forensic Lectures In Hindi | Last moment tuitions | Digital forensics process / cyber forensics |
| cns-u4 | 11 | 4oJiBmRqJq4 | File Carving, Metadata & Deleted Data Recovery in Hindi \| Digital Forensics Episode 94 | GlobalTech Infosystems | Data recovery |
| cns-u4 | 11 | lfDdrMKyD1o | How File Systems Work in Digital Forensics Investigations Ep 6 | WsCube Cyber Security | OS / file-system forensics |
| cns-u4 | 11 | IuBLnSEUGCk | Email Forensics Explained in 5 Minutes \| Cyber Security & Digital Forensics I GTU DIPLOMA SEM 6 | Guptasmartclasses | Email crimes and violations / email forensics |
| cns-u4 | 13 | SMMemzKTF7s | Lec-42 : Cloud Security Threats and Mitigation Strategies | Gate Smashers | Cloud threats, risks and solutions |
| cns-u4 | 15 | mfSr-c9sAjI | Introduction To Blockchain Part-1 Explained in Hindi | 5 Minutes Engineering | Blockchain intro, decentralized systems & DLT |
| cns-u4 | 15 | NG-oONGrRoc | Merkle Tree in Blockchain 🔥🔥 | Perfect Computer Engineer | Hash & Merkle tree |
| cns-u4 | 15 | 2VWhJgeQiXE | Types of Blockchain : Public, Private, Hybrid and Consortium Explained in Hindi | 5 Minutes Engineering | Public vs private blockchain |
| cns-u4 | 15 | 80GC5USD_ds | Consensus in Blockchain Explained in Hindi | 5 Minutes Engineering | Consensus and its types |
| cns-u4 | 15 | -2RJz-_8lbo | What are Smart Contracts in Blockchain Explained in Hindi | 5 Minutes Engineering | Smart contracts |
| cns-u4 | 15 | XZD39fYJ0XI | What is Solidity Explained in Hindi l Blockchain Series | 5 Minutes Engineering | Solidity basics |
