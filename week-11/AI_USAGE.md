# AI Usage Disclosure — Week 11

**Student:** Shynbulat Kazbek

**Student ID:** 24B032123

**Date:** 2026-11-29

AI-use level D. I asked Codex to carry out the lab while I followed the work. I understand how the booking rules and explanation are kept separate, and I can explain both repairs.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | `gpt-6.2-sol` | Feature contract, initial patch and test design | `lab-report.md`, `app/src/booking.ts`, `availability.ts`, `explain.ts`, `App.tsx`, `index.css`, `explain.test.ts` |
| Local llama.cpp b6594 | Qwen2.5-0.5B-Instruct Q4_K_M GGUF | Three prompt trials with independent contexts and the same fictional inputs | No app edits. Codex saved the prompts, raw replies and run settings in `evidence/prompt-trials/`. |
| Codex | `gpt-6.2-sol` | Separate read-only review phase in the same session | No app edits. The exact prompt, answer, diff and before/after proof are in `evidence/review/`. |
| Codex | `gpt-6.2-sol` | Verify the findings, make both focused repairs and check the final build | `app/src/explain.ts`, `App.tsx`, `explain.test.ts`, `explain-ui.test.ts`, and test and review evidence |
| Codex with Chromium and GitHub CLI | `gpt-6.2-sol` | Browser checks, report and reflection drafts, declaration, commits, push and PR | `evidence/`, `lab-report.md`, `submission.yml`, this file and the Week 11 branch |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2)**

No separate student diff review. Under my request, Codex reviewed every proposed change and entered the decisions. I followed that process, and the exact patch is saved.

**No API key, token or provider call is anywhere in `app/src/`**

Yes. The app has a local mock and a local failure simulation. The experiment used a downloaded model in a separate local process. The app does not call it.

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no change afterwards**

Yes. Ordinary writes to the review source were denied during the review. The before and after hashes and clean Git status match. The file owner restored the write bits after the review phase.

**I labelled every finding in §7.3 after verifying it myself**

No separate unaided check. Codex opened the sources and ran the tests on my behalf. The V1 and V2 tests first failed in the expected way, and V3 is marked plausible. I followed the evidence and can explain why each label was chosen.

**I used another assistant as well**

Yes. The local Qwen model produced replies for the three prompt trials. Codex was the builder and reviewer. The model name, file hash and runtime settings are in `evidence/prompt-trials/run.json`.

**Every terminal output in lab-report.md was pasted from a real run, unedited**

Yes. The raw logs include the baseline, the feature run, the review failures, the final tests and the build. The initial TypeScript build error and all three unedited prompt replies are also saved. Chromium ran the UI checks at two sizes and Codex inspected the real screenshots. I did not do a separate hand test or test on a physical phone.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the assistant**

Yes. The wrapper stops waiting at the deadline and uses the original reason for a fallback. A reply that disagrees with the original reason or adds another time fails validation. Neither path alters the booking decision.

**Anything I accepted from the AI without fully understanding it**

I understand the rule order, the output checks and both repairs. The model runtime itself is outside my implementation, and I do not claim to know how the model chooses tokens. The explanation and reflection in my report were drafted with AI assistance.

Signed: Shynbulat Kazbek

Date: 2026-11-29
