# Daniel Mikhail

## Senior Software Engineer | Platforms, Real-Time Systems & the Products on Top
------------------------------------------------------  -  ---------------------------------------------------------------- - -----------------------------------------------------------------
[dan.mikhail@gmail.com](mailto:dan.mikhail@gmail.com)   |  [mikhaidn.github.io/Plokmin](https://mikhaidn.github.io/Plokmin) | [linkedin.com/in/danmikhail](https://linkedin.com/in/danmikhail/)
------------------------------------------------------  -  ---------------------------------------------------------------- - -----------------------------------------------------------------

I build the shared layer that lets other people make something quickly, then work on it until it is easy to use. 7+ years across Verily’s HIPAA-regulated healthcare platform and Yahoo’s advertising data pipelines (Go, TypeScript, Python). Since leaving Verily I have built a browser platform that turns phones, cameras and gamepads into controllers for games on a shared screen.

Experience
---------

---------------------------------------------------------------------      -----------------------
**Verily Life Sciences (Alphabet)**, Software Engineer | (Boston, MA)      July 2022 - August 2026
---------------------------------------------------------------------      -----------------------

- **Freed other teams from waiting on mine.** Built the participant APIs (Go, gRPC, FHIR) that **100+ engineers** built features on, with an extension layer for adding their own data without changing the core model.
- **Closed 700 patient accounts to make a March 2026 contract deadline.** One closure meant about 200 operations and could time out. I turned a hackathon idea into a bulk tool that did them all, sparing clinical staff an **estimated 58 extra hours** of urgent work that week.
- **Turned two-week patient data fixes into one-day jobs** with a reusable backfill framework. Senior engineers with urgent fixes of their own chose to use it.
- **Let clinicians move on while the system finished the work.** Moved account closure, which touched about 7 services, out of the browser and into one backend workflow with safe retries. Three engineers built it in parallel.
- **Kept teams from blocking each other on Disenrollment.** As lead engineer, turned requirements from clinicians, Product, UX and 4+ senior engineers into API contracts, so each team could build on its own.
- **Halved MVP delivery time** for clinician dashboard features by splitting the work so junior engineers could build in parallel. The React components became the reference for 4+ teams.
- **Kept the platform moving through turnover.** My guides and contract tests onboarded 10+ engineers and PMs. Also co-led a mentorship program of about 20 pairs.

------------------------------------------------------------------------------------      ------------------------
**Verizon Media Group (Yahoo!)**, Software and Production Engineer | (Champaign, IL)      August 2018 - March 2021
------------------------------------------------------------------------------------      ------------------------

- **Caught pipeline trouble before it became a missed deadline.** Ran production for advertising data pipelines on Hadoop, and built a tool showing the live health of multiple streaming pipelines.
- Automated pipeline expansion and monitoring (Python, Django, AWS), and delivered COPPA and GDPR work ahead of schedule.

Independent Work, 2025 - 2026
---------

I set the direction, playtest on real devices and decide what ships. AI coding agents (Claude) write most of the code.

**[Plokmin Tools](https://mikhaidn.github.io/PlokminTools/)**, phones as controllers for games in a TV’s browser (TypeScript, WebRTC, MediaPipe)

- **A room of up to eight can start playing by scanning a code**, with no app to install and no game server to run. One shared layer handles pairing, clock sync and rollback for every game.
- **Camera games feel fair despite the lag.** They track bodies on the device, measure the delay, and judge each swing by what the player saw at the time.
- 1,379 unit tests, plus browser tests that play the games, make frequent releases safer.

**[The Parlor](https://mikhaidn.github.io/TheParlor/)**, offline card games, started so my grandma could play without ads (JavaScript, PWA)

- Seven playable games, a daily FreeCell deal and replays that fit in a link.

Education
---------
- **Master of Computer Science (MCS)**, University of Illinois Urbana-Champaign, 2021 - 2024
- **B.S., Computer Science**, Rose-Hulman Institute of Technology, Terre Haute, IN, 2014 - 2018

Core Skills
---------
- **Languages:** Go, TypeScript, Python, SQL, Java
- **Systems:** REST, gRPC, WebRTC, distributed systems, sagas, data pipelines (Hadoop, Spark)
- **Platform:** GCP, AWS, Docker, Kubernetes, CI/CD, contract testing
