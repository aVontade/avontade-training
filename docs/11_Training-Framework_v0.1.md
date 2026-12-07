# Training framework — qualifying a cohort to run the method
### Turning IT students into analysts who can defend a finding, with agentic tools doing the typing

Version 0.1 · 7 Dec 2026 · companion to `09_Engagement-Workflow` and `11_…` step pages (`site/index.html`)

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

---

## 4 · Eight modules

Two per rung, roughly. Each module has one artefact — if there is no artefact, the module did not happen.

### M0 · The method and why it is not fear-selling *(all rungs, 3 hours)*
Teaches the economics: why a vendor-created threat cannot be diagnosed honestly, why evidence-first is slower
to sell and impossible to fake. **Artefact:** a one-page written answer to "why would a client pay for a
finding they could have found themselves?"

### M1 · Scope, law and the boundary *(rungs 0–2, 6 hours)*
The Cybercrimes Act 19 of 2020, POPIA, what "authorised" means in practice, and the four ways an engagement
becomes unlawful: unnamed system, unnamed person, expired window, verbal permission. **Artefact:** a scope
letter drafted from a real client brief, with three deliberate traps inserted by the instructor, all three caught.

### M2 · The check library *(rungs 1–2, 2 weeks part-time)*
Forty checks across eight control areas. Each trainee owns five and must make them reproducible by someone
else. **Artefact:** five checks with capture method, time estimate, expected output and failure mode — handed to
a peer who has never seen them, who must reproduce all five blind.

### M3 · Evidence custody *(rungs 1–2, 4 hours)*
Hashing, timestamping, naming, attribution, and the discipline of capturing before interpreting.
**Artefact:** an evidence store for a simulated engagement, in which any file can be verified by a stranger in
under two minutes.

### M4 · Passive collection in three passes *(rungs 1–2, 3 days on a range)*
Email and identity; payments, patch and backup; suppliers, incident and physical. The rule that holds it
together: **nothing is exploited, nothing goes offline**. **Artefact:** a complete evidence set for the range,
with a dated observation for every control area.

### M5 · Controlled tests and refusals *(rungs 2–3, 2 days)*
The three authorised tests, run to the letter, plus the harder skill: recording a refusal as a finding about
assurance rather than a gap in the report. **Artefact:** a test log where at least one test was refused and
correctly documented.

### M6 · Writing for a board *(rungs 2–3, 1 week)*
Loss-chain mapping, sequencing by loss prevented per rand spent, and the one-page version that a director
actually reads. **Artefact:** a board one-pager for a real (anonymised) finding, presented to the cohort for
tearing apart.

### M7 · Working with an agent, without outsourcing judgement *(all rungs, ongoing)*
See §5. **Artefact:** a pack section drafted with an agent, plus the review log showing every claim the agent
made that the trainee checked, corrected or deleted.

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
