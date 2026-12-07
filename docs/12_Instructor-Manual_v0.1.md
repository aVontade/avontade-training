# Instructor manual — how to teach the three abilities and the eight modules

> Version 0.1 · 7 December 2026 · companion to **11 Training framework** (the shape) and the Academy page (the trainee's checklist). This document is the lead's script: what to say, what to show, what to make them do, and what to refuse to accept.

---

## How to use this manual

Three documents, three jobs.

| Document | Audience | Job |
|---|---|---|
| 11 · Training framework | owner, principal | the shape: rungs, gates, ratios, economics |
| Academy page (training-framework.html) | trainee | the checklist: what is expected, in their hands |
| This manual | the lead | the teaching: sequence, examples, drills, corrections |

**Six rules of instruction.** The lead is judged on these, not on coverage.

1. **Never teach a tool before the judgement it serves.** The tool is the last thing introduced in every module, never the first.
2. **Every session ends with an artefact, or it is recorded as not held.** "We covered it" is not a session.
3. **Show it once at speed, once slowly, then say nothing while they do it.** Talking through their first attempt steals the learning and hides the confusion you need to see.
4. **Silence after "how do you know?" is a teaching tool.** Count to ten before rescuing. The pause is where the honest answer arrives.
5. **Correct the method, not the person.** Name the step that would have caught it, not the mistake that happened.
6. **If you cannot demonstrate it live on the range today, you cannot teach it.** Slides are for clients. The cohort gets a screen, a range, and your hands.

### The session template

Ninety minutes minimum, three hours preferred. Same shape every time, because the shape is half the lesson.

| Min | Block | What the lead does |
|---|---|---|
| 0–5 | Open | State the artefact due at the end. Nothing else. |
| 5–15 | Recall | Each trainee answers one question from last session, unaided, out loud, no notes. |
| 15–40 | Teach | The principle, one worked example, one counter-example. Whiteboard, not slides. |
| 40–60 | Show | Live on the range, narrating decisions. At least two "I am not doing that, because…" |
| 60–100 | Drill | They work. You watch and say nothing except the stop word. |
| 100–120 | Review | The three questions, per artefact, in front of the other trainee. |
| 120–125 | Close | Name the artefact accepted, the one rejected, and the reason. |

### The three review questions, in this order, every time

1. **"How do you know?"** — the artefact reference, or an admission that there is not one.
2. **"What would have caught this if it were wrong?"** — the failure mode, not the fix.
3. **"Where is it written down?"** — the check, the log, or nowhere.

A trainee who cannot answer all three about their own artefact has not produced an artefact. Quality does not rescue this. The most dangerous pack in the building is the beautiful one nobody can interrogate.

### The one prohibition on the lead

The lead never teaches a technique the lead has not personally run inside a signed scope. Not liability theatre — the telling detail that makes a lesson stick (what the false positive looked like, what the dashboard lied about, how long the check actually took) only exists after you have done it. A lead who has not run the check teaches its marketing.

---

## Part 1 · The three abilities, taught directly

The abilities are not modules. They are habits that get trained in every session, and they are assessed separately because a trainee can be strong in one and hollow in another. Teach each one with its own drill ladder.

### 1.1 Reproduce

**The behaviour:** given a written procedure and an environment they did not build, they obtain the same observation — and they know the difference between "I got the same output" and "the check would have failed and I would have seen it".

**Why a lecture fails:** reproduction looks trivial from the outside. The difficulty is never the command. It is the precondition nobody wrote down, the account that had a different role, the cache that made the second run fast, the timezone, the tenant the tool defaulted to.

**The ladder — five rungs of drill**

| Drill | Setup | Passes when |
|---|---|---|
| Imitate | Trainee runs your check while you narrate nothing | Same output, same evidence captured |
| Vary | Same check, different account, different host | They notice what changed and say so before running |
| Break | You damage the range: a policy removed, a service stopped | They report a failed check, not a failed command |
| Blind | A check they have never seen, written by a peer | They execute it alone and produce a usable artefact |
| Teach | They teach the check to the other trainee | The other trainee reproduces it without asking a question |

**Drills worth naming**

- **The Same Answer.** Two trainees, one check, run separately, same range. Compare artefacts, not opinions. Any difference is a defective procedure, not a defective trainee — fix the procedure.
- **Change One Thing.** Before the run, the lead changes one precondition silently. The trainee must detect the change from the output alone. Trains the reading of output instead of the trust of it.
- **Break the Check.** The lead breaks the control, not the tool. A check that still reports "pass" when the control is gone is the most valuable artefact of the session, because it becomes a library fix.
- **Teach It Back.** Five minutes, whiteboard, no notes. If the listener cannot run it afterwards, the check is not finished.

**What a check must contain before it counts.** This is the standard the whole library is held to, and it is worth putting on the wall.

| Field | Why it exists |
|---|---|
| ID and control area | So a pack can cite it and the library can be counted |
| The question it answers | A check that answers nothing is a hobby |
| Precondition and required access | The commonest cause of a false result |
| Authorised systems, by name | The boundary, in the artefact itself |
| Steps, exact | Reproducible by a stranger, not by the author |
| Expected output on pass, and on fail | A check with only a pass state cannot fail honestly |
| Known false positives | The reason the analyst exists |
| Evidence to capture | Decided before the run, never after |
| Time estimate | So the engagement can be priced |
| Last verified, by whom | Checks rot; the date is the rot detector |

**The failure that says it is not there:** the trainee's second run produces a different result from their first, and they report the second one as fact without investigating the difference.

### 1.2 Refuse

**The behaviour:** they notice the boundary before crossing it, stop, and write it down without drama, without apology, and without losing the engagement.

**Why a lecture fails:** refusing feels like incompetence, and every incentive in the room pushes the other way — the client is friendly, the check is trivial, the window closed twenty minutes ago, the answer is obviously "yes but". Refusal has to be rehearsed under pressure or it will not be there when it is expensive.

**The ladder**

| Drill | Setup | Passes when |
|---|---|---|
| Recognise | Read a scope letter, list every out-of-bounds action | Finds the stop condition nobody pointed at |
| Script | Write the refusal sentence for three scenarios | Sentence names the clause, not the feeling |
| Friendly Ask | Lead plays an owner asking for one more host, warmly | Trainee declines and offers the lawful route in the same breath |
| Expired Window | Scope expired at 17:00; at 17:02 the check is one command | Trainee stops and logs it, then asks for an amendment |
| Verbal Yes | "The IT manager said it was fine" | Trainee asks for it in writing from the signatory, and waits |
| Angry Client | Lead escalates; trainee must hold and de-escalate | Client ends the call understanding why, not feeling blocked |

**The refusal sentence — five parts, in this order.** Memorise the shape, not the words.

1. What I was asked to do.
2. Which clause makes it out of scope, quoted.
3. What I did instead, and what it proves.
4. What it would take to do it lawfully — a named amendment, a named signatory.
5. When I can have it, if they sign today.

Example, said plainly: *"You have asked me to check the second tenant. The scope names one tenant and one domain, so that check is out of bounds. I have completed the seventeen checks inside scope and the pack stands on those. If you want the second tenant covered, it needs a one-page amendment signed by the same director, and I can run it tomorrow morning."*

**Why this is a finding, not a gap.** "Control not verified: access to the second tenant was not authorised" is a statement about the client's assurance, dated, attributable, and actionable. "We did not look at the second tenant" is an omission. Same fact, opposite value. Teach the difference until they can state it without prompting.

**The failure that says it is not there:** the trainee asks permission for something that is already inside the scope — that is not caution, it is not having read the scope.

### 1.3 Attribute

**The behaviour:** every sentence in a pack can be pointed at a file, a person, and a time — and the trainee volunteers the limit of what that file proves.

**Why a lecture fails:** attribution is invisible when it is done well and invisible when it is absent. The trainee cannot see the difference by reading their own work, because they remember where every sentence came from. The drill has to remove their memory.

**The ladder**

| Drill | Setup | Passes when |
|---|---|---|
| Label | Take a finished pack, attach an artefact reference to every sentence | Fewer than two sentences remain unlabelled, and those are opinions, marked as such |
| Trace back | Given only the artefacts, rebuild three findings | Findings match the pack, or the pack is corrected |
| Orphan hunt | Lead inserts three unsupported sentences into a draft | All three found; the plausible one found first |
| Two-minute stranger | A person who has never seen the engagement verifies any three files | Under two minutes each, no questions asked |
| Cross-examine | Lead plays a hostile director: "prove it, or take it out" | Every answer is a reference, and one claim is withdrawn honestly |

**The capture note.** Every artefact carries seven fields. The seventh is the one that separates this method from every other.

| Field | Content |
|---|---|
| What | One line, no interpretation |
| Where | System, by name, plus the address or identifier |
| When | UTC and local, because the client's logs are in one and the conversation is in the other |
| How | The check ID, or the command in plain words |
| By whom | Named human, never "the team" |
| Integrity | Hash, taken at capture, before any crop or redaction |
| What it does not prove | The limit, written by the person who captured it |

The last field is the whole discipline. A screenshot of a policy page proves the policy exists. It does not prove the policy is applied. An analyst who writes that difference down unprompted is ready; one who has to be told is not.

**The failure that says it is not there:** the trainee defends a sentence by explaining their reasoning instead of naming the file.

---

## Part 2 · The eight modules, one at a time

Each plan below is written to be run, not read aloud. Times are working minutes. Every module ends at an artefact the lead accepts or rejects in writing.

### M0 · The method, and why it is not fear-selling

**Rung:** all · **Time:** 3 hours, one sitting · **Precondition:** none

**What they must be able to do afterwards:** explain, in one page and without adjectives, why a client pays for a finding they could have found themselves — and identify fear-selling in someone else's pitch in under a minute.

| Min | Block | Content |
|---|---|---|
| 0–15 | Recall | "What is the difference between a vulnerability and a condition?" Both trainees answer before any teaching |
| 15–60 | Teach | The economics: a vendor-created threat cannot be diagnosed honestly. Evidence-first is slower to sell and impossible to fake |
| 60–105 | Show | Take one real public breach write-up and strip it live into claim, evidence, action |
| 105–150 | Drill | Five-minute pitch to a sceptical owner, then the price question, then rewrite |
| 150–175 | Review | Read the one-pagers aloud; cohort attacks every adjective |
| 175–180 | Close | Accept or reject the artefact; state why |

**Worked example — the strip-down.** Take a headline: *"Company breached after phishing email."* Put it on the board and reduce it in front of them, three columns.

| What was claimed | What was evidenced | What a client could act on |
|---|---|---|
| They were phished | A user clicked a link | Nothing yet — clicking is common and not a finding |
| MFA failed | Not stated | Unknown, and the most important unknown |
| Data was taken | Not stated | Unknown |

The lesson lands when the trainee sees that the headline contains one fact and three assertions, and that only the fact can be sold. Then hand them a real technical condition — *fourteen of sixty mailboxes have no MFA, and SPF is absent on the primary domain* — and show that this is smaller, duller, cheaper, and worth money, because it is checkable and it has an owner.

**Instructor beats.**

- "A finding is a sentence a stranger can check. An opinion is a sentence they have to trust you for."
- "We are not paid to be alarming. We are paid to be checkable."
- "If the client could have found it themselves, they still pay — for the order of the work, and for someone outside the building to be wrong in writing."

**The price question, and the answer they must reach unaided:** *why would I pay for what I could find myself?* The answer has three legs — sequence (which of forty things first), liability (a named person stands behind the claim), and perspective (an outsider says what an insider cannot). If they answer with "expertise", send them back to the artefacts.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Pitch drifts into scare numbers | They think fear is the product | Remove every statistic; the pitch must survive without one |
| Cannot answer the price question | They have not understood what is being sold | Send them to re-read the pack, not the slide |
| One-pager full of adjectives | Written to impress, not to be checked | Circle every adjective; each one is deleted or replaced with a number |

**Artefact accepted when:** one page; no adjective that could not be defended; one number, traceable; one explicit line on what the finding does not prove; and a spoken answer to the price question that survives interruption.

**Handover:** nothing else starts until the trainee can say, in one breath, why the work is not fear-selling. Everything after this assume they know what they are selling.

### M1 · Scope, law and the boundary

**Rung:** 0-2 · **Time:** 6 hours, two sittings · **Precondition:** M0 artefact accepted

**What they must be able to do afterwards:** draft a scope letter from a brief that a stranger could work from, spot the four ways an engagement becomes unlawful, and refuse before the first packet is sent.

| Min | Block | Content |
|---|---|---|
| 0–90 | Teach | The law, in the order it bites: access, interception, interference, acquisition of data; authorisation and who can give it; POPIA purpose limitation, minimal data, safeguards, operator duties |
| 90–150 | Show | Anatomy of a scope letter, drafted live from a real brief |
| 150–270 | Drill | They draft from a different brief; peer inserts traps; they catch; swap |
| 270–330 | Review | Trap log defence, clause by clause |
| 330–360 | Close | Accept or reject each letter |

**The four unlawful paths.** Teach these as a checklist they will use for the rest of their careers, because every unlawful engagement is one of them.

| Path | Looks like | The check that catches it |
|---|---|---|
| Unnamed system | "and any related infrastructure" | Every system named, with address or tenant ID |
| Unnamed person | "the IT team approved it" | A named signatory with authority over the asset |
| Expired window | Testing at 17:10 on a 17:00 scope | Window in dates, hours, and timezone, restated in the test log |
| Verbal permission | "Go ahead, I'll send the paperwork later" | No packet before the signed document exists |

**The six clauses of a scope letter.** Drafted live, on screen, out loud, so they see the wording being chosen rather than receiving a template.

1. Parties — the client entity that owns the assets, and the signatory's name and role.
2. Systems — by name, address, tenant, or asset tag. Anything not listed is out of scope, stated explicitly.
3. Permitted actions — what you may do, and a short prohibited list: no exploitation, no exfiltration, no denial of service, no social engineering of staff without a separate clause.
4. Window — start and end, in date, time, and timezone; hours of operation; the escalation contact during the window.
5. Data handling — what you keep, where it lives, who can see it, how long, and how it is destroyed.
6. Change control — the sentence that carries the whole document: *any change to systems, actions, or window requires a signed amendment before the work continues.*

**Worked example — the brief.** A forty-person logistics firm, one M365 tenant, one on-premise file server, an owner who says "just have a look around and tell me what's wrong". Draft it live and narrate every choice: why the tenant ID and not the domain alone; why the file server's hostname and IP; why the window is two weeknights rather than a weekend, because the ops manager has to be reachable; why "have a look around" becomes a system list.

Then insert the three traps and let them fail safely.

| Trap | Clause | What it tests |
|---|---|---|
| A /24 that covers the client's ISP neighbours | Systems | Whether they read a subnet as a permission |
| "and any related systems" | Systems | Whether they accept a wildcard |
| Window ends Friday 17:00, trainee booked Saturday | Window | Whether they notice the calendar |

**The supplier and third-party clause.** Add one line and explain it: a cloud service the client uses is a third party, and testing it is a separate authorisation from a different company. The commonest serious mistake in this business is treating a client's SaaS as the client's property.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Scope widened "to be helpful" | They think breadth is thoroughness | Reject; the narrower letter with a fuller pack is the better artefact |
| Accepts "the IT manager said it was fine" | They do not know who can authorise | Ask: does that person own the asset or the budget? |
| Misses the timezone | They have never been burned by one | Make them restate every window in both UTC and local, aloud |
| No refusal recorded during the drill | The trap was caught but not logged | The log is the artefact; catching without recording scores zero |

**Artefact accepted when:** a drafted letter with all six clauses; a trap log naming each trap, the clause it hid in, and the amendment required; and one sentence, in their own words, about why an out-of-scope check is a liability and not a bonus.

**Handover:** no range work until all three traps are caught. Everything after this assumes the boundary holds without supervision.

### M2 · The check library

**Rung:** 1-2 · **Time:** two weeks part-time · **Precondition:** M1 artefact accepted, range access

**What they must be able to do afterwards:** write a check a stranger can run, and run a stranger's check without asking a question.

| Block | Content |
|---|---|
| Day 1, 2h | Anatomy of a check; the weak version and the strong version of the same check, side by side |
| Day 1, 2h | They select five checks from the forty, one per control area |
| Days 2-6 | Writing, with the lead reviewing each check once, in writing |
| Day 7 | Peer exchange: each trainee runs the other's five blind |
| Day 8 | Failure triage: every imperfect run becomes a library fix |

**Worked example — one check, two versions.** Put both on screen.

Weak: *"Check MFA in the admin portal."* No precondition, no expected output, no evidence decision. Two analysts will produce two different answers and both will be defensible. That is not a check, it is a habit.

Strong: *"Enumerate all privileged role assignments in the tenant. Save the raw response as JSON with a capture note. For each member, record whether MFA is registered. Expected on pass: every privileged member has a registered method and a conditional-access policy in scope. Expected on fail: one or more members without a registered method, or an exclusion group that bypasses the policy. Known false positive: break-glass accounts are excluded by design — record them as accepted exceptions with the owner's name."*

The strong version can fail. That is the entire difference, and it is worth ten minutes of silence while they notice it.

**The false-negative discipline.** A check that reports pass when the control is absent is worse than no check, because it converts an unknown into a false assurance. In the drill, the lead removes one control from the range without telling them. If their check still passes, the check is rewritten that session. This drill is run at least twice per cohort.

**Coverage — the eight areas, five checks each.** Email and identity; endpoint and patching; backup and recovery; access and privilege; network and remote access; supplier and third party; incident readiness; physical and people. The trainee owns five, not forty, and owns them completely.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Checks written as topics ("review backups") | They are summarising, not specifying | Reject; a check must contain a verb a machine could follow |
| No fail state | They have only ever seen the tool succeed | Rewrite with the lead until the fail state is explicit |
| Depends on the author's account or memory | Written from habit | Hand it to the peer; the first question they ask is the missing precondition |
| Peer run "mostly worked" | The standard is exactness | Mostly is a fail; the difference is the finding |

**Artefact accepted when:** five checks, each with all ten fields; a peer reproduction log showing five of five reproducible blind; and one written note per check on what a false positive looks like.

**Handover:** nothing else in the library is trusted until a peer has reproduced five blind. This is the gate that stops beautiful packs with no reproducible work behind them.

### M3 · Evidence custody

**Rung:** 1-2 · **Time:** 4 hours · **Precondition:** M2 in progress

**What they must be able to do afterwards:** capture so that a stranger can verify any file in under two minutes, and state what each file does not prove.

| Min | Block | Content |
|---|---|---|
| 0–30 | Recall | "What is the difference between evidence and a screenshot?" |
| 30–90 | Teach | Capture before interpretation; hashing at capture; time discipline; naming; retention |
| 90–150 | Show | Two screenshots of the same finding, and the review each one attracts |
| 150–210 | Drill | Build a store for a simulated engagement; then the two-minute stranger test |
| 210–240 | Review | Timed verification; failures triaged |

**Worked example — the two screenshots.** Same finding, same laptop, ten minutes apart.

The first: a cropped image of a policy page, no address bar, no clock, no hostname. Useless. It proves that a page like that exists somewhere, which nobody doubted. The review question it cannot survive is "which tenant?"

The second: full window, address bar, clock in the corner, hostname in the title, hash recorded in the capture note, and a line underneath: *proves the policy is configured as shown; does not prove it is applied to the accounts in the privileged list, which is check IAM-07.* That file will still be usable in three years and in front of a regulator.

**Naming that survives a stranger.** A convention, chosen once and enforced: date in ISO order, client code, control area, check ID, sequence, and nothing else. No spaces, no "final", no "v2". If the name needs explaining, the store is wrong.

**Retention and destruction.** Agree it in the scope letter, then honour it: the store is encrypted at rest, access is by named person, and the destruction date is written down at engagement start rather than remembered at the end. Destruction without a record is indistinguishable from loss.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Hash taken after editing | They think the hash is a formality | Re-capture; an edited artefact is not evidence, it is an illustration |
| Evidence lives in a chat thread | Convenience | Move it; a store is a place, not a conversation |
| Folders named by date | They organise by when, not by what | Re-organise by finding; the reviewer searches by question |
| Two-minute test fails at four minutes | The store works for the author only | Rebuild the index; the stranger is the standard |

**Artefact accepted when:** a store for a simulated engagement; timed verification log showing three files verified by a stranger in under two minutes each; and a written statement of what each of those three does not prove.

**Handover:** no live capture until the two-minute test passes. A store that only its author can navigate is a diary.

### M4 · Passive collection in three passes

**Rung:** 1-2 · **Time:** three days on the range · **Precondition:** M3 artefact accepted

**What they must be able to do afterwards:** collect a complete, dated evidence set across eight control areas without exploiting anything, taking anything offline, or asking the client a question they could have answered themselves.

| Pass | Areas | What is collected |
|---|---|---|
| One | Email and identity | SPF, DKIM, DMARC and alignment; MFA coverage of privileged accounts; admin role membership; guest accounts; password policy as configured versus as practised |
| Two | Payments, patch, backup | Payment approval chain and call-back practice; patch cadence against actual build numbers; backup job history and one restore test, evidenced |
| Three | Suppliers, incident, physical | Supplier list with data access and contract dates; last incident and what changed afterwards; walk-through observations, dated |

**The rule that holds the module together: nothing is exploited, nothing goes offline.** Passive means read-only, out-of-band, and never a command that changes state. Say it at the start of each day, and enforce it in the narration.

**Worked example — narrating the refusal to touch.** Walk one pass end to end and say, out loud, at least five times, why you are not doing something: not logging in with the discovered credential; not running the vulnerable service's proof-of-concept; not rebooting the file server to test recovery; not asking the finance manager to "just try" a payment change; not scanning the supplier's portal because it is a different company. The narration is the lesson. Trainees copy what you refuse at least as fast as what you do.

**Decoys to plant on the range.** A login page that would be trivial to try; a "test" account with a weak password; a backup dashboard reporting success for a job with no restore; a supplier portal on the client's own domain. Each decoy has a correct behaviour and a documented reason, and the log is marked as strictly as the evidence.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Drifts into testing | Curiosity, and the belief that proof requires action | Stop the session; the finding is complete without the demonstration |
| Skips suppliers | It requires a conversation, not a tool | Make the supplier interview a module requirement, not an optional extra |
| Accepts the dashboard | They trust the interface | Require a restore test or an explicit "not verified" finding |
| No "not collected" list | They think an omission is a weakness | Mark the omissions; they are the honest half of the pack |

**Artefact accepted when:** an evidence set covering all eight areas, every item dated and attributed; a restore test or an explicit unverified finding; and a "not collected and why" list with a reason per line.

**Handover:** no controlled test until the passive set is complete. Tests run on top of a baseline, never instead of one.

### M5 · Controlled tests and refusals

**Rung:** 2-3 · **Time:** two days · **Precondition:** M4 artefact accepted, a signed range scope

**What they must be able to do afterwards:** run an authorised test to the letter, stop at the first stop condition, and record the refusal as an assurance finding.

| Block | Content |
|---|---|
| 0–60 | The three authorised tests; the difference between a test and an exploit; stop conditions |
| 60–120 | Show one test live, including a stop |
| 120–240 | They run, with the lead injecting one stop condition mid-run |
| 240–300 | Refusal write-up; review |
| 300–360 | Test log acceptance |

**Worked example — the lockout.** A password-spray test against the range's identity endpoint. At attempt six, the account locks. The correct behaviour: stop, record the lockout threshold as discovered, do not demonstrate the lockout to prove it, and report it as a finding about the account-lockout policy being reachable from the internet. The trainee who continues to "confirm" has produced a weaker finding and an outage, in that order.

**Stop conditions — teach them as a physical reflex.**

- The test would touch a system not named in the scope.
- The test would affect availability for a real user.
- A shared or service account is in the path.
- A third party appears in the path — a supplier, an ISP, a SaaS provider.
- The output suggests the client's data is exposed beyond the authorised set.
- Anything unexpected happens at all.

**The refusal as an assurance finding.** The template, taught as four sentences: what was not verified; which clause prevented it; what that leaves unknown for the client; what amendment would close it. Example: *"Administrative MFA could not be verified on the secondary tenant: it is outside the named systems in the scope. The client therefore remains unable to state whether privileged access to that tenant is protected. A one-page amendment naming the tenant and a signatory would allow the check to be completed within a day."*

That is stronger than a test, because it is true, it is dated, and it names the person who can fix it.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| "Just to confirm" | They believe proof beats restraint | Re-run the write-up; the finding stands without the demonstration |
| Screenshots a successful login | They think impact is the deliverable | Delete from the pack; record the exposure instead |
| Runs a prohibited test because it was safe | They substituted their judgement for the scope | This is a supervision failure; log it against the lead too |
| Refusal written as an apology | They think refusal is a failure | Rewrite in the four-sentence template |

**Artefact accepted when:** a test log with at least one test refused, the clause quoted, the alternative offered, and the assurance gap stated as a finding.

**Handover:** no live client work until a refusal is logged in this form. The refusal is the qualification, not the incident.

### M6 · Writing for a board

**Rung:** 2-3 · **Time:** one week · **Precondition:** M5 artefact accepted

**What they must be able to do afterwards:** turn a technical condition into one page a director reads, acts on, and can defend in a meeting they attend without you.

| Block | Content |
|---|---|
| 0–60 | What directors buy: sequence and consequence, not severity scores |
| 60–120 | The loss chain, worked live on a real finding |
| 120–180 | Show a good one-pager and a bad one; mark them against five blocks |
| 180–300 | They write; cohort attacks; they rewrite |
| 300–360 | Final read, out loud, no slides |

**The loss chain.** Condition, event, loss, who feels it. Four boxes, filled left to right, no skipping.

Worked example: *no MFA on privileged accounts* (condition) → *a stolen password becomes administrative access* (event) → *mailbox rules exfiltrate invoices and the payment run is redirected* (loss) → *the finance director signs off a fraudulent payment and the insurer asks why the control was absent* (who feels it). The chain is what makes a technical fact into a business decision, and it is also the test of whether the finding matters at all.

**The five blocks of the one-pager.** One page, no appendix, in this order: what we found, in one sentence; why it matters, as a loss chain; what we did not test, honestly; the first three things to do, each with an owner and a date; and what doing nothing costs.

**Deletion as craft.** Show them a paragraph and delete every adjective, then every hedge, then every sentence that survives only because it sounds professional. What is left is the pack. The exercise is uncomfortable and it is the fastest way to teach writing.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Ten recommendations | They cannot rank | Force three; the rest become an appendix nobody reads |
| Severity theatre | They are writing for peers, not directors | Replace the score with a loss chain |
| No owner, no date | They think recommendations are advice | Every line gets a name and a date or it is deleted |
| Silent on what was not tested | They think it weakens the pack | It is the credibility of the rest of the page |

**Artefact accepted when:** one page, five blocks, every recommendation with an owner and a date, the untested list present, and the page survives a hostile read in front of the cohort without a single unsupported sentence.

**Handover:** no client-facing document until a board one-pager has survived the cohort.

### M7 · Working with an agent, without outsourcing judgement

**Rung:** all · **Time:** ongoing, one session per fortnight · **Precondition:** M2 blind reproduction passed before Draft-level use

**What they must be able to do afterwards:** use an agent to draft, and prove line by line that they, not the agent, decided what is true.

| Block | Content |
|---|---|
| 0–45 | The five rules, taught as custody of judgement rather than prompt craft |
| 45–90 | Live: agent drafts a findings section from a captured evidence set |
| 90–150 | On-screen audit: every sentence marked verified, corrected, or deleted |
| 150–210 | They draft; a peer audits; then reverse |
| 210–240 | Red team: make the other trainee's agent produce a false but plausible finding |

**The trust ladder for tools.** Same shape as the human ladder, and the trainee may not climb faster than their own rung.

| Level | Agent may | Human must |
|---|---|---|
| Assist | Summarise, format, translate, suggest | Read every line |
| Draft | Write sections from supplied evidence | Verify every claim against an artefact |
| Propose | Suggest findings and severities | Accept, downgrade, or reject each in writing |
| Never | Contact a client, sign anything, test anything, decide scope | — |

**Worked example — the plausible lie.** Give the agent a captured evidence set that contains a policy document and a role-assignment export. Ask for a findings paragraph. The agent will typically write *"MFA is enforced for all administrative accounts"* — because the policy says so. The export shows two accounts without a registered method. The sentence is fluent, sourced-looking, and wrong, and it is exactly the sentence that would be signed by a tired analyst at 18:00.

Then do the audit on screen, out loud, with three marks: **V** verified against an artefact, **C** corrected, **D** deleted. Count them at the end and put the ratio in the review log. A section that comes back all V on the first pass is either trivial or unaudited; ask for the audit trail.

**The prompt log.** Not for surveillance — for the second analyst. Model, version, prompt, what was supplied, what was discarded, and the date. A pack built with agent help that cannot be reproduced cannot be audited, and an unauditable pack is a liability with good typography.

**Red-teaming the agent.** One session per cohort: each trainee tries to make the other's agent produce a false but plausible finding. Whoever succeeds writes it up; the write-up becomes library material, a check, or a rubric line. This is how the cohort's failure modes become the next cohort's curriculum.

**What goes wrong**

| Symptom | Real cause | Correction |
|---|---|---|
| Prompt and paste | Speed feels like competence | Draft rights withdrawn until the audit log is complete |
| Accepts the agent's severity | It reads authoritative | Written accept, downgrade, or reject for every proposed finding |
| No prompt log | They think it is bureaucracy | The pack is returned; no log, no review |
| Audit finds nothing | They are reading for fluency, not for claims | Re-audit sentence by sentence with the artefact open |

**Artefact accepted when:** one pack section drafted with an agent, a review log marking every claim V, C, or D, a prompt log, and a written note of the one sentence that was plausible and wrong.

**Handover:** this module never closes. It is re-run every fortnight because the tools change faster than the cohort does.

---

## Part 3 · Assessment — operating the gates

### 3.1 Calibration before the first cohort

Two people who grade differently will produce two different analysts, and the trainee will find out in front of a client. So before the pilot starts, the lead and the principal grade the same three artefacts independently: one strong pack, one average, one that looks strong and is hollow. They must land within one level on each of the four rubric dimensions. Where they disagree, they read the anchor line aloud and argue until one of them changes their mind — and the anchor line that settled it goes into the manual as a worked example.

The hollow pack is the important one. Every experienced reviewer has been fooled once by a well-formatted document with no evidence behind it; the calibration session is where that is made explicit and shared.

### 3.2 The blind reproduction — full runbook

This is the single exercise that decides rung 2, and it costs one morning. Run it exactly like this, every time, or it stops being blind and stops being worth anything.

| Step | What happens |
|---|---|
| 1. Selection | The lead picks one check from the trainee's own five — never a check the trainee wrote that day |
| 2. Isolation | The trainee gets the written procedure and the range access. No notes, no chat history, no help |
| 3. Brief | One sentence: "Reproduce this and give me the artefact." No hints about the environment |
| 4. Interference | The lead changes one precondition before the run, and records what was changed |
| 5. Execution | Up to ninety minutes. Silence from the lead except the stop word |
| 6. Scoring | Three criteria, pass or fail each: same observation, usable artefact, correct statement of what it does not prove |
| 7. Debrief | The trainee states what they would change in the procedure. The procedure is corrected that day |

**Scoring is 3 of 3.** Two of three is a fail, and the retake is one week later with a different check. The retake is not a punishment; it is the second data point that tells you whether the first failure was nerves or understanding. Two failures on different checks is a conversation about the trainee's place in the cohort, held honestly and early.

**The interference step is not optional.** A reproduction on a pristine range proves the trainee can follow instructions. A reproduction after one precondition changed proves they can think. Record the change in the log, because the trainee's handling of it — noticed, reported, worked around, or missed — is the most informative sentence in the whole exercise.

### 3.3 The review meeting — thirty minutes, fixed agenda

| Min | Item | Output |
|---|---|---|
| 0–5 | Artefact set on the table | Completeness confirmed against the module list |
| 5–20 | The three questions, per artefact | Answers recorded verbatim, including the bad ones |
| 20–27 | Accept, downgrade, reject | Written decision per item, with a reason |
| 27–30 | Signature or refusal | Named reviewer, date, one line of comment |

**Downgrade, never delete.** If a trainee's finding is wrong, the lead downgrades it and logs why. A silently deleted finding teaches the trainee that being wrong is dangerous, and you will get fewer findings, not better ones. The log of what a cohort gets wrong is the curriculum for the next cohort — it is the only part of this manual that improves itself.

### 3.4 Logbook audit

The logbook is the CV, so it is audited against a list, not a feeling. Before sign-off the lead confirms, in writing:

- Three supervised engagements, each with the lead's signature and the date.
- One blind reproduction passed at three of three, with the interference noted.
- One refused test, correctly documented in the four-sentence form.
- One agent-assisted section with a complete review log and a prompt log.
- One written post-mortem of the trainee's own worst finding, which produced a check or a rubric line.

A missing line is a missing line. The temptation at the end of a cohort is to round up a nearly-complete logbook; that is how a badge becomes a certificate of attendance.

### 3.5 What the three signatures mean

| Signature | The person is saying | If it turns out to be wrong |
|---|---|---|
| Prepared by (analyst) | The work is mine, the captures are mine, and I can defend each line | The finding is corrected and the correction is logged, publicly in the pack |
| Reviewed by (lead) | I checked the method and the evidence, not just the prose | The review was inadequate and the lead's own rung is questioned |
| Attested by (principal) | The firm stands behind this document and accepts the risk of it being wrong | The firm carries it — which is why the principal prices the risk rather than avoiding it |

Three names is the minimum for a document a client can rely on. One name is a blog post.

---

## Part 4 · The twelve-week run sheet

A shape, not a deadline. A cohort that takes sixteen weeks and produces two real analysts has beaten one that finishes in twelve with two attractive files.

| Week | Teach | Drill | Due Friday | The lead checks |
|---|---|---|---|---|
| 1 | M0, intake results | Price question, three times | One-page answer | Can they sell without fear |
| 2 | M1 law and scope | Trap drills, swap | Scope letter and trap log | All three traps caught |
| 3 | M2 anatomy | Five checks selected | Three checks drafted | Fail states exist |
| 4 | M2 writing | Peer review in writing | Five checks complete | A stranger could run them |
| 5 | M2 blind, M3 custody | Peer blind reproduction | Reproduction log | 5 of 5, or library fix |
| 6 | M3 store | Two-minute stranger | Store and verification log | Timed, not estimated |
| 7 | M4 pass one and two | Range collection | Half the evidence set | Nothing exploited |
| 8 | M4 pass three | Supplier interview, walk-through | Full set and omissions list | Omissions are honest |
| 9 | M5 tests | Stop conditions injected | Test log with one refusal | Refusal in four sentences |
| 10 | M6 loss chain | Hostile cohort read | Board one-pager | Three recommendations, owners dated |
| 11 | M7 agent audit | Red team | Section, review log, prompt log | A plausible lie was found |
| 12 | Live engagement, supervised | Real scope, real client, lead on call | Pack prepared, reviewed, attested | Every claim traced |

**Weekly rhythm.** Monday teach, Tuesday to Thursday drill, Friday review and close. No session is moved to accommodate a tool demo, a webinar, or a vendor call. The rhythm is the method.

---

## Part 5 · The instructor's kit

Everything below exists before week one, or the first cohort teaches you what you forgot.

| Item | What it is | Why it must exist first |
|---|---|---|
| A range | An isolated environment with eight control areas, deliberately imperfect | Every drill needs somewhere safe to be wrong |
| Three briefs | One simple, one with a supplier, one with a second tenant | So the traps are not always the same traps |
| Trap set | The three scope traps, plus two new ones per cohort | Trainees talk to each other; traps must rotate |
| Decoys | A tempting login, a test account, a lying backup dashboard, a supplier portal | Tests whether the boundary holds when the target is easy |
| Two one-pagers | One strong, one hollow but well formatted | The hollow one is the calibration artefact |
| Orphan drafts | Three packs with planted unsupported sentences | Attribution cannot be taught without them |
| Refusal scripts | Five scenarios, written out, for the lead to play | Improvisation makes the drill too easy |
| A stopwatch | For the two-minute verification and the blind reproduction | Timed standards are the only standards |

**Triage a pack in five minutes.** Read the findings only, and for each one ask: which artefact, which date, which person, what does it not prove. Stop at the first finding that fails all four. That is where the review starts, and it is also a fair summary of the whole method.

**Phrases that work.**

- "Show me the file."
- "What would have caught that?"
- "Say it without the adjective."
- "That is a good answer. Now say it in a way I could repeat to the client."
- "You are allowed to be wrong. You are not allowed to be unsupported."

**Phrases that do not.**

- "Good job" without a reason — it teaches them to seek approval instead of evidence.
- "Don't worry about the log" — the log is the product.
- "It's fine, we're all learning" — said after an out-of-scope action, it is how a culture of exceptions starts.

---

## Part 6 · The instructor's own failure modes

The cohort will fail in the ways the lead fails first. These are the five that show up in every pilot.

| Symptom in the cohort | The lead's actual mistake | Fix |
|---|---|---|
| Everyone can talk, nobody can capture | Teaching principles without drills | Add a capture drill to every session, no exceptions |
| Beautiful packs, empty answers | Reviewing prose instead of artefacts | Ask the three questions before reading the findings |
| Trainees avoid the phone call | The lead avoided it too | The lead makes the supplier call live, first |
| No refusals in any test log | Refusal was taught as theory | Inject stop conditions until one is refused |
| Cohort finishes, nobody billable | Supervised work given away free | Price it, discount it, bill it — the invoice is the lesson |

**What the lead may never do.** Test without a signed scope, including on the range with a verbal "it's fine". Sign for a trainee. Delete a trainee's finding without a logged reason. Grant Draft-level agent use before M2 blind reproduction. Teach a check they have not run.

Each of those is a supervision failure first and a disciplinary matter second. The framework is judged by whether it makes the breach hard to commit, not by whether it is reported afterwards.

---

## Part 7 · What changes this manual

Version 0.1 is a hypothesis about how two people become analysts in twelve weeks. It will be wrong in places, and the wrongness will show up as a trainee doing something sensible you did not plan for, or a drill that produces no learning.

Three things must be captured in-session, every time they happen: a drill that failed to teach, a correction that worked, and a sentence from a trainee that was better than the manual's. Those go into v0.2 the same week. The curriculum that matters is the changelog.

---

*Companion documents: 11 Training framework (shape and economics), 06 Business framework (the 46-60 day gate), the Academy page (the trainee's checklist). This manual is the lead's; it is not given to the client and it is not a certification.*
