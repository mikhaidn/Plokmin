# Daniel Mikhail

## Senior Software Engineer | APIs, Developer Platforms & Distributed Systems
------------------------------------------------------  -  ---------------------------------------------------------------- - -----------------------------------------------------------------
[dan.mikhail@gmail.com](mailto:dan.mikhail@gmail.com)   |  [mikhaidn.github.io/Plokmin](https://mikhaidn.github.io/Plokmin) | [linkedin.com/in/danmikhail](https://linkedin.com/in/danmikhail/)
------------------------------------------------------  -  ---------------------------------------------------------------- - -----------------------------------------------------------------

Software engineer who builds the APIs and platforms other engineers build on (Go, REST/gRPC, distributed systems), looking to bring that to software that drives physical machines. 7+ years across Verily's HIPAA-regulated healthcare platform and Yahoo's production data pipelines. I design for the person on the other side of the interface and foster the engineering communities around me.

Experience
---------

---------------------------------------------------------------------                          -----------------------
**Verily Life Sciences (Alphabet)**, Software Engineer | (Boston, MA)                          July 2022 - August 2026
---------------------------------------------------------------------                          -----------------------

REST and gRPC services for a modular, HIPAA-regulated diabetes care and research platform (Go, React/TypeScript, GCP, FHIR healthcare data standard)

* **APIs & System Design**
  - Built the **Participant System's APIs** that **100+ engineers** built features on, around its domain model: CRUD plus clinical data consistency and validation, and **async multi-step workflows (sagas)** across services
  - Designed the hardest of those sagas, Close Account, as **one backend request** instead of frontend fanout, so **3 engineers built it in parallel**; carried the HIPAA-compliant rollout through cross-service debugging and rate-limit negotiation
  - Lead engineer for **Disenrollment**: turned requirements from clinical experts, UX/PM, and 4+ senior/staff engineers into the implementation and the **API contracts** between teams
  - Let downstream teams add the participant data they needed **without changing the core model**, by designing an extension layer on FHIR resources

* **Developer Platform & Tooling**
  - Kept contracts stable while the Participant squad rotated through **10+ engineers and PMs**: wrote the developer guides and contract tests that onboarded them and let other teams integrate on their own
  - Built a **reusable backfill framework** and multithreaded client (rate limiting, safe pagination, provenance) that cut bulk data fixes from **~2 weeks to 1 day**, at 2–3 runs a month of ~1,000 patients each
  - Cut Consent System test cycle time **75%** by decoupling frontend and backend test suites

* **Frontend Platform & Mentorship**
  - Built the core React/TypeScript components of a micro-frontend that became the **reference for 4+ teams**; split it into a Backend-for-Frontend architecture so junior engineers worked in parallel, **halving MVP delivery time**
  - **Co-led the team mentorship program**: ~20 active mentor/mentee pairings, with lesson plans I designed


--------------------------------------------------------------------------------                                       ------------------------
**Verizon Media Group (Yahoo!)**, Software Production Engineer | (Champaign, IL)                                       August 2018 - March 2021
--------------------------------------------------------------------------------                                       ------------------------

Production owner for advertising data pipelines on Hadoop (Pig, Oozie, Spark) across AWS and on-prem RedHat clusters

- Automated pipeline expansion and monitoring (Python, Django, AWS Redshift/EC2/SNS, Bash)
- Built a full-stack **monitoring tool** giving real-time health visibility across multiple streaming pipelines
- Delivered urgent compliance work (COPPA, GDPR) **ahead of schedule**; coordinated Spectre/Meltdown patching across on-prem clusters


Education
---------
- **Master of Computer Science (MCS)**, University of Illinois Urbana-Champaign — 2021 – 2024
- **B.S., Computer Science**, Rose-Hulman Institute of Technology, Terre Haute, IN — 2014 – 2018

Core Skills
---------
- **Languages:** Go · Python · TypeScript · Java · SQL
- **APIs & Architecture:** REST · gRPC · Domain-Driven Design · Distributed Systems · Async Workflows (Sagas)
- **Platform & DevOps:** GCP · AWS · Docker · Kubernetes · CI/CD · Developer Tooling
- **Interests:** Human-Computer Interaction · Education · Physical & Data Modeling
