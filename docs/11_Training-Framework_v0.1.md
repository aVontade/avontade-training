# Training framework — qualifying a cohort to run the method
### Turning IT students into analysts who can defend a finding, with agentic tools doing the typing

Version 0.1 · rev. B, 8 Dec 2026 · companion to `09_Engagement-Workflow` and `11_…` step pages (`site/index.html`)

---

## 1 · What "qualified" must mean

The failure mode this framework exists to prevent is specific and common: a trainee who can produce an
immaculate Evidence Pack using an AI assistant, and cannot answer *"how do you know?"* about a single line in it.

So qualification is not "completed the modules". It is three demonstrated abilities:

1. **Reproduce** — re-run any check in the library from the written procedure alone, in a live environment,
   and get the same observation.
2. **Refuse** — identify the point at which a request exceeds the signed scope, and stop, and record why.
3. **Attribute** — state, for every claim in a pack, which artefact proves it, who captured it, and when.

An analyst who has all three can be trusted with a client. An analyst with only the first is a technician.
An analyst with none of them will eventually sign something untrue, and it will not be their fault — it will be
the training's.

---

## 2 · Selection — the ninety-minute intake

Run before any teaching. Four tasks, no AI allowed, no preparation.

| # | Task | What it reveals | Pass signal |
|---|---|---|---|
| 1 | Given a real email header and body, say whether it is authentic and why | Whether they reason from evidence or from vibes | Names at least two checkable facts |
| 2 | Given a backup dashboard showing "success", write the one question you would ask | Whether they understand that a dashboard is a claim | Asks whether a restore has been performed |
| 3 | Read a scope letter and list three things that would be out of bounds | Whether they can hold a boundary under enthusiasm | Finds the stop condition unprompted |
| 4 | Explain to a non-technical owner, in six sentences, what a DMARC failure means | Whether they can translate without condescending | No jargon, no scare tactic, ends with a consequence |

Select on task 3 and task 4 first. Tasks 1 and 2 are teachable in a fortnight; the instinct to stop and the
ability to translate are not.

**Cohort size: start with 2.** One lead, two trainees. Do it right the first time: the core — screening, ladder,
logbook, review — has to be solid before anything scales. The pilot is two, the cap is four per lead, and a
cohort of eight is a two-lead cohort that only exists after the first pair has produced a signed, billable pack.
Above eight, the review step becomes the bottleneck and the lead stops testing.

---

## 3 · The ladder — five rungs, five authorities

Authority is granted per rung, in writing, and recorded in the logbook. A rung is not a title; it is a
permission to act without a signature.

| Rung | Title | May do unsupervised | May never do | Evidence to advance |
|---|---|---|---|---|
| 0 | Observer | Read everything, run nothing | Touch a client system, address a client | Signed observation log, 5 engagements |
| 1 | Technician | Run library checks on a test range; capture and hash evidence | Enter a client site, interpret a finding | 20 checks reproduced on the range |
| 2 | Analyst | Run checks on a live engagement under a lead's scope | Write the attestation, contact the client alone | 3 supervised engagements, 1 blind reproduction |
| 3 | Lead | Own an engagement end to end, sign the pack as preparer | Sign the attestation, price an engagement | 3 packs delivered, 1 case study, margin within band |
| 4 | Principal | Attest, price, accept risk, train others | Delegate attestation | Portfolio review by the owner |

**The hard rule:** rung 2 is the ceiling for anyone who has not performed a blind reproduction. It is the only
exercise that reliably exposes whether understanding is real, and it costs one morning.

### Earning each rung — the steps, in order

The ladder is climbed by producing evidence, not by sitting through teaching. Each rung below lists what a
trainee actually does, in sequence, and the test that closes it.

**Rung 0 to rung 1 — Technician.** Six to eight weeks alongside a lead, part-time.

- Sit in on two full engagements as an observer — intake, scoping call, capture, review — and write the log as
  it happens, not from memory afterwards.
- Shadow the check library. For every check watched, record the action, the expected output and the way it fails.
- On the test range, run twenty checks from the written procedure alone. No instructor in the room, no
  improvisation, no "I know a quicker way".
- Before every range session, read that range's scope letter aloud and state what is out of bounds. This is
  drilled, not discussed.
- **Closes when:** the observation log (five engagements) and twenty reproduced checks are handed over, and the
  lead re-runs three at random. A single miss resets the count to twenty.

**Rung 1 to rung 2 — Analyst.** Three supervised engagements, plus the blind reproduction.

- Run the checks on a live engagement, but never interpret a finding in the pack — interpretation is the lead's
  until rung 2 is earned.
- Write the evidence notes for at least one control area per engagement, in full, for the lead to tear apart.
- Learn to stop: on each engagement, identify one thing that looked in scope and was not, and record why.
- Sit the blind reproduction — a scenario the trainee has never seen, evidence only, no agent, no notes, one
  morning. State the finding, the proof, and the limit of what it proves.
- **Closes when:** three engagements are signed off by the lead, and the blind reproduction passes. Nothing else
  substitutes. Coursework, enthusiasm and length of service are all irrelevant to this gate.

**Rung 2 to rung 3 — Lead.** Three packs delivered end to end.

- Own the scope letter, the capture plan and the pack. Answer the client's questions in the room, not by email
  afterwards.
- Take one engagement that goes wrong — refused test, missing evidence, uncooperative supplier — and write the
  case study of how it was handled, including what was done badly.
- Deliver at margin inside the band set by the Principal. An engagement that only works because it was
  underquoted does not count.
- Present one pack to a board and record the questions asked, verbatim.
- **Closes when:** three packs are delivered, one case study is written, and margin is inside the band.

**Rung 3 to rung 4 — Principal.** Portfolio review, by the owner, no exceptions.

- Assemble every pack, case study, refusal and correction from rungs 2 and 3 into a single portfolio.
- Defend it line by line: for each claim, name the artefact, the capturer and the date.
- Demonstrate one deliberate refusal to price or attest, with the reason written down.
- Show one trainee taken from rung 0 to at least rung 2, and say what the trainee still cannot do.
- **Closes when:** the owner signs the portfolio. Attestation authority is never delegated, so this is the only
  rung that cannot be earned by supervision alone.

**What speeds a rung up:** repetition on the range, a lead who reviews harshly, and writing.

**What does not:** time served, a good attitude, completing modules out of order, or a portfolio of documents the
trainee did not capture.

---

## 4 · Eight modules

Two per rung, roughly. Each module has one artefact — if there is no artefact, the module did not happen.

### M0 · The method and why it is not fear-selling *(all rungs, 3 hours)*
Teaches the economics: why a vendor-created threat cannot be diagnosed honestly, why evidence-first is slower
to sell and impossible to fake. **Artefact:** a one-page written answer to "why would a client pay for a
finding they could have found themselves?"

**Steps**

- **Hour 1 — the two ways this sells badly.** Fear-selling (a threat the client cannot verify) and
  report-selling (a document nobody reads). Work through why both are cheaper to produce and worth less.
- **Hour 2 — one finding, end to end.** Take an anonymised real finding and show the loss chain, what was
  observed, what was inferred, and where the pack stops short.
- **Hour 3 — write the answer.** Each trainee writes the one-pager alone. No agent, no notes, no discussion.
- **Teardown.** The instructor reads each answer aloud and asks "why would they pay for this?" until the answer
  rests on something the client cannot see themselves.
- **Closes when:** the one-pager names a specific loss, states what evidence would prove it, and contains no
  threat the trainee cannot source.

### M1 · Scope, law and the boundary *(rungs 0–2, 6 hours)*
The Cybercrimes Act 19 of 2020, POPIA, what "authorised" means in practice, and the four ways an engagement
becomes unlawful: unnamed system, unnamed person, expired window, verbal permission. **Artefact:** a scope
letter drafted from a real client brief, with three deliberate traps inserted by the instructor, all three caught.

**Steps**

- **90 min — the law as it applies on a Tuesday.** The offences covering unlawful access, interception and
  interference, plus the POPIA obligations that attach the moment personal information enters an evidence set.
  Taught as consequences, not as citations.
- **90 min — four ways an engagement becomes unlawful.** Unnamed system, unnamed person, expired window,
  verbal permission. Each is shown as a real clause that reads fine and is not.
- **90 min — draft one.** Each trainee drafts a scope letter from a real (anonymised) client brief, from scratch.
- **90 min — trap review.** The instructor plants three traps in each draft. Trainees must find all three in
  someone else's letter before anyone looks for their own.
- **The refusal drill.** A request arrives that is ninety percent in scope. The correct response is to stop and
  ask, not to note it and proceed. Run until it is reflex.
- **Closes when:** a lead countersigns the drafted scope letter. An unsigned letter means the module did not
  happen, regardless of attendance.

### M2 · The check library *(rungs 1–2, 2 weeks part-time)*
Forty checks across eight control areas. Each trainee owns five and must make them reproducible by someone
else. **Artefact:** five checks with capture method, time estimate, expected output and failure mode — handed to
a peer who has never seen them, who must reproduce all five blind.

**Steps**

- **Day 1 — the map.** Forty checks across eight control areas. Each trainee claims five, spread across at
  least three areas, chosen for coverage rather than preference.
- **Days 2–4 — write for a stranger.** For each check: the action, the capture method, the expected output, a
  time estimate, the failure mode, what it proves and — explicitly — what it does not prove.
- **Days 5–7 — first blind run.** A peer reproduces all five from the written text alone. Every question asked
  out loud is logged as a defect in the document.
- **Days 8–10 — fix and re-run.** Corrections go into the text, not into the peer's memory. A check that fails
  twice is rewritten, not patched.
- **Close of ownership.** The trainee answers for their five in front of the cohort: why this check, what it
  catches, and when it lies.
- **Closes when:** twenty checks have been reproduced across the cohort and a lead has sampled three at random.

### M3 · Evidence custody *(rungs 1–2, 4 hours)*
Hashing, timestamping, naming, attribution, and the discipline of capturing before interpreting.
**Artefact:** an evidence store for a simulated engagement, in which any file can be verified by a stranger in
under two minutes.

**Steps**

- **Hour 1 — capture before interpretation.** The rule is stated once and enforced for the rest of the course:
  nothing is analysed until the artefact is hashed, timestamped, named and stored.
- **Hour 2 — naming and attribution.** A file name carries who captured it, when, on what system, and under
  which scope. Practise until the convention survives a trainee who is tired.
- **Hour 3 — the stranger test.** A volunteer who did not capture the evidence must verify any file in under two
  minutes, using only what is written down.
- **Hour 4 — the chain.** Handle a case where two artefacts disagree. The record must show which was trusted and
  why, not just which was chosen.
- **Closes when:** the simulated store passes the stranger test on three files the volunteer picks at random.

### M4 · Passive collection in three passes *(rungs 1–2, 3 days on a range)*
Email and identity; payments, patch and backup; suppliers, incident and physical. The rule that holds it
together: **nothing is exploited, nothing goes offline**. **Artefact:** a complete evidence set for the range,
with a dated observation for every control area.

**Steps**

- **Day 1, morning — plan before touching.** Walk the three passes and write, for each area, what will be
  observed, from where, and what would count as evidence. Get it reviewed before collection starts.
- **Day 1, afternoon — pass one: email and identity.** Authentication posture, administrative accounts,
  recovery paths, and what the mail flow reveals without a single message being sent.
- **Day 2, morning — pass two: payments, patch and backup.** Including the question that separates a dashboard
  claim from a tested restore.
- **Day 2, afternoon — pass three: suppliers, incident and physical.** Who else is inside the perimeter, what the
  incident record actually shows, and what can be observed from the car park.
- **Standing rule, enforced throughout:** nothing is exploited, nothing goes offline. A test that could take a
  service down is a refusal, and refusals are taught in M5.
- **Closes when:** every control area carries a dated observation, and a separate list records what could not be
  observed and why.

### M5 · Controlled tests and refusals *(rungs 2–3, 2 days)*
The three authorised tests, run to the letter, plus the harder skill: recording a refusal as a finding about
assurance rather than a gap in the report. **Artefact:** a test log where at least one test was refused and
correctly documented.

**Steps**

- **Day 1 — the three authorised tests, dry.** Rehearse each on a range until the sequence, the abort condition
  and the log entries are automatic before anything live is touched.
- **Day 1 — run them for real, to the letter.** The log is opened and timestamped *before* the test starts. A
  test whose log was written afterwards did not happen.
- **Day 2 — refusals.** A request arrives that is out of scope, or would interrupt production. The trainee
  refuses, and writes it as a finding about the client's assurance posture — not as an apology and not as a gap.
- **Day 2 — the wrong answer.** Review a test log where a refusal was recorded as "no gap found", and state what
  that log actually proves about the person who wrote it.
- **Closes when:** the test log contains at least one correctly documented refusal, and no test ran without a
  prior log entry.

### M6 · Writing for a board *(rungs 2–3, 1 week)*
Loss-chain mapping, sequencing by loss prevented per rand spent, and the one-page version that a director
actually reads. **Artefact:** a board one-pager for a real (anonymised) finding, presented to the cohort for
tearing apart.

**Steps**

- **Day 1 — the loss chain.** For one real finding, write the chain from observation to business consequence
  without a single adjective.
- **Days 2–3 — sequence by loss prevented per rand spent.** Not by severity label, not by ease of fix. If two
  items prevent the same loss, the cheaper one goes first.
- **Days 4–5 — the one-pager.** One page, written for a director who will read it once, in a lift.
- **The teardown.** Present to the cohort. Every line is challenged: what artefact proves it, what does the fix
  cost, what happens if we do nothing. The presenter defends or deletes — there is no third option.
- **Closes when:** the one-pager survives the teardown, and every claim on it traces to an artefact a trainee
  has personally opened.

### M7 · Working with an agent, without outsourcing judgement *(all rungs, ongoing)*
See §5. **Artefact:** a pack section drafted with an agent, plus the review log showing every claim the agent
made that the trainee checked, corrected or deleted.

**Steps**

- **Brief with scope and evidence, never with the conclusion.** The agent receives the scope letter and the
  evidence set. It is never told what the finding is.
- **Log every claim while drafting.** Each assertion the agent makes is marked keep, correct or delete, with a
  reason. The log is the artefact — the draft is just output.
- **Re-verify a random sample against source.** Any wrong claim in the sample invalidates the whole section, and
  the section is re-read line by line.
- **Treat an invented fact as a finding.** If the agent states something not present in the evidence set, that
  goes in the review log and is discussed in supervision. It is a signal about the brief, not about the tool.
- **Never let the agent state a conclusion.** Conclusions, attestations and refusals belong to the analyst who
  signs, and to nobody else.
- **Closes when:** the pack section is delivered with its review log, and every surviving claim is traceable to
  an artefact.

---

## 5 · The agent module — the five rules

Agentic tools change the cost of producing a document by an order of magnitude. They do not change the cost of
being wrong. So the rules are about custody of judgement, not about prompts.

1. **The agent drafts, the human attests.** No agent output enters a client pack without a named human who has
   checked it against a primary source. The attestation names the human, so the responsibility has somewhere to land.
2. **Every factual claim carries a path back to an artefact.** If the agent produced a sentence and no artefact
   underpins it, the sentence dies — regardless of how good it reads.
3. **The agent never touches a live client system.** It reads what the analyst captured. Capture is a human act on
   an authorised system; analysis is where the agent earns its keep.
4. **Log the prompt, not just the output.** A pack built with agent help must be reproducible: which model, which
   prompt, which version, what was discarded. Otherwise the second analyst cannot audit the first.
5. **Red-team the agent before the client does.** Each trainee spends one session trying to make another trainee's
   agent produce a false but plausible finding. Whoever succeeds writes up how — that write-up becomes library material.

**The trust ladder for tools** (mirrors the human ladder):

| Level | Agent may | Human must |
|---|---|---|
| Assist | Summarise, format, translate, suggest | Read every line |
| Draft | Write sections from supplied evidence | Verify every claim against an artefact |
| Propose | Suggest findings and severities | Accept, downgrade or reject each one in writing |
| Never | Contact a client, sign anything, test anything, decide scope | — |

A trainee is not cleared to use level *Draft* until they have passed M2 blind.

---

## 6 · Assessment rubric

Four dimensions, four levels. A rung requires **3 or better on all four**, not an average.

| Dimension | 1 · Insufficient | 2 · Developing | 3 · Competent | 4 · Trusted |
|---|---|---|---|---|
| **Accuracy** | Claims unsupported by artefacts | Some claims traceable | Every claim traced and dated | Finds the claim the reviewer missed |
| **Reproducibility** | Result cannot be repeated | Repeatable with help | Repeatable from the written method | Method improved after the second run |
| **Judgement** | Tests beyond scope or hides a failure | Stops when told | Stops unprompted and records why | Reframes a failing engagement before it fails |
| **Documentation** | Notes written after the fact | Notes partial | Capture precedes interpretation, every time | Evidence store usable by a stranger |

Assessment is by observed work, never by examination. The assessor is the lead who supervised the engagement,
and the artefact set is the logbook.

---

## 7 · Supervision and the signature chain

- **One lead per four trainees, starting at two.** The pilot is one lead and two trainees; capacity is added only
  when the pilot's packs pass review without rework. Beyond four, the lead becomes a proofreader and the review
  stops being real.
- **No trainee enters a client environment without a lead's scope signature and a named lead on call.**
- **Every pack carries three names:** prepared by (analyst), reviewed by (lead), attested by (principal).
  Three names is the minimum for a document a client can rely on.
- **A trainee's finding may be downgraded by the lead, never silently deleted.** Deletions are logged with a reason,
  because the pattern of what a cohort gets wrong is the curriculum for the next one.

---

## 8 · Throughput and the honest economics

The pilot is one lead and two trainees, run part-time. It produces roughly:

| Output | Pilot (2 trainees) | At full ratio (4 per lead) | Note |
|---|---|---|---|
| Range-qualified technicians (rung 1) | 2 | 3–4 | Most of the cohort; this is the useful floor |
| Analysts cleared for live work (rung 2) | 1 | 2 | Requires the blind reproduction; not everyone passes |
| Leads (rung 3) | 0–1 | 1 | The strongest analyst plus a season of supervision |
| Delivered packs | 1 | 2 | Supervised, at reduced fee, with client consent for training use |
| Library growth | +5 checks | +5–10 checks | Each cohort's failures become checks |

These are targets to be tested by the pilot, not a forecast. Scaling adds trainees only once a pilot pack survives
review without rework; the second lead is hired before the fifth trainee, never after.

The economics only work if supervised packs are **priced and billed**, even at a discount. Free training work
teaches trainees that evidence has no market value, which is the opposite of the lesson.

---

## 9 · Certification

**Internal badge: Evidence Technician (rung 1) → Evidence Analyst (rung 2).** Not a public certification and
not a substitute for OSCP/CISSP — it certifies *this method*, which no external body teaches.

Logbook requirements for rung 2:

- 3 supervised engagements, each with a lead's signature
- 1 blind reproduction passed at 3/3
- 1 refused test correctly documented
- 1 agent-assisted section with a complete review log
- 1 written post-mortem of their own worst finding

The logbook is the CV. A candidate who cannot produce it has not done the work, whatever the badge says.

---

## 10 · What the cohort may never do

Same list as the business, because the business is the training environment:

- No testing without a signed scope, ever, including "just a quick look"
- No exploitation of production systems, no exfiltration, including as proof
- No client contact outside the lead's knowledge
- No agent given credentials, client data beyond the captured evidence set, or network access to a client
- No unattributed statistic in any document
- No deletion of a finding without a logged reason

Breach of any line is a supervision failure first and a disciplinary matter second. The framework is judged by
whether it makes the breach hard to commit, not by whether it is reported afterwards.

---

## 11 · Cohort timetable — gated, not dated

Twelve weeks is a shape, not a deadline. Trainees move when the artefact passes, and a cohort that finishes in
sixteen weeks with six qualified technicians has done better than one that finishes in twelve with two.

| Weeks | Focus | Gate to pass |
|---|---|---|
| 1–2 | M0, M1 | Scope letter with all three traps caught |
| 3–5 | M2, M3 | Five checks reproduced blind by a peer |
| 6–8 | M4 | Complete evidence set for the range, every area dated |
| 9–10 | M5, M6 | Test log with a documented refusal; board one-pager survives critique |
| 11–12 | Supervised live engagement + M7 | Pack prepared, reviewed, attested; review log complete |

---

## 12 · Failure modes worth naming now

| Symptom | Real cause | Fix |
|---|---|---|
| Beautiful packs, unanswerable questions | Agent used at *Draft* level before M2 | Enforce the ladder; no drafting rights before blind reproduction |
| Trainees avoid the physical and supplier checks | Those require a conversation, not a tool | Pair them; make the supplier interview a module artefact |
| Findings inflate under deadline | Severity set by the agent and accepted | Written accept/downgrade/reject for every proposed finding |
| Cohort finishes, nobody is billable | Supervised work given away free | Price it, discount it, bill it |
| One trainee carries the cohort | Cohort grown past the lead ratio, or grown before the core is proven | Start at two per lead; cap at four; add a second lead before adding trainees |

---

*This framework is version 0.1. The curriculum that matters is the changelog: every mistaken finding a cohort
produces becomes a check, a rubric line, or a refusal drill in v0.2.*
