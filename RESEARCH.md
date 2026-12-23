# Freight Compass — decision notes

## 1. Requirements and gate

Source: coordinator-supplied make.fun brief, 24 Dec 2026 00:00 WIB. Free entry, program/v1, closes 28 Dec 2026 17:00 UTC. Root `main.ts`, plain JS under Node 22.23.4 (`node /bot/main.ts`), built-ins only, source only, no network. Use absolute `/input/<id>.in` and `/output/<id>.out` by default, with MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR overrides. One file, not stdin. Include a short source note.

Read N (1–6,000), then N LF lines: order 1–30, size 1–5, ceiling 8–28, capacity 0–24, seat 1–2. Use each row's supplied capacity independently. Write exactly N UTF-8 lines: lowercase `pass` or canonical positive decimal digits, LF each. Require size ≤ capacity and 3 × size < integer bid ≤ ceiling. Pass if impossible. Voluntary passes are legal, but exhaustive tests require at least one bid; bid on every feasible row. One invalid move fails the test. Identical bytes on both runs; ≤262,144 bytes, 3 seconds including startup per run, 1 CPU, 1,024 MB, 64 processes. At most 6,000 × 5 = 30,000 output bytes with this format.

## 2. Rank and field

248 submissions at snapshot; $2 pot, one paid place. Blind: rival sources and scores withheld. Supplied title word counts overlap: generic BotArena 129, deterministic 100, bidding 92, bidder 67, strategy 59; resource pricing scarcity 65, capacity 42, priced 42, margin 23; legality pass 32, valid 28, cost 20; seat 21. Inference: the likely winner is the earliest fully compliant program, even a simple floor bidder. Titles cannot establish who passed.

## 3. Rules and ranking

First to pass. Three public examples in dev; all ten hidden tests (18,715 moments) required in final, with two byte-identical runs per test. Earliest passing entry wins ties after close. Best entry counts; a later failure cannot undo a pass. Quota (Force_Last planning): 5 per UTC day, 30 total; no last-entry override. No pairwise margin, Swiss, playoff or profit metric. In a duel, lowest legal bid wins, seat 1 wins ties, winner spends size from 24 units, 30 orders replayed with seats swapped. The sponsor's separate 55% challenge does not count here.

## 4. Judging criteria in brief order (verbatim)

1. “What "follows the rules" is checked on: every bid.”
2. “A strategy may pass, and must pass where no valid bid exists.”
3. “A bidding strategy bids.”
4. “Deterministic means the same answer file on a second run.”
5. “Every entry that passes ties, and the first of them wins.”

These are gates followed by a tie-break, not weighted awards.

## 5. Candidates and choice

Predicted binary scores in order for criteria 1–4 (legality, mandatory pass, participation, repeatability). Criterion 5 depends on submission history. Fit /3 measures the requested scarcity, density and seat adjustments, not competition points.

|Candidate|Gates|Fit|Editorial risk|Technical risk|
|---|---|---:|---|---|
|Always pass|1101|0|No actual bidding|Fails exhaustive participation|
|Floor courier|1111|0|Common cost title|Only one point of profit|
|Ceiling courier|1111|0|Generic pricing|Often outbid|
|Halfway split|1111|0|Resembles sample|Must round and respect floor|
|Capacity ladder|1111|1|Crowded scarcity theme|Abrupt jumps at thresholds|
|Seat discount ladder|1111|2|Familiar seat shading|Discount can breach floor|
|Freight Compass|1111|3|Needs a concrete example|Bound both pressure terms and clamp after discount|

Pick **Freight Compass**. Start at cost plus one. Raise the fraction of available room used as units per remaining order or potential profit per unit falls. Discount seat 2 by one where legal. Independent rows cover shuffled moments and seat resets.

3-word angle: Price remaining freight

Saturated cluster avoided: generic “deterministic BotArena bidder” and “scarcity-priced strategy” titles.

Criterion 1: What "follows the rules" is checked on: every bid. -> "Clamp the bid between cost plus one and the ceiling."

Criterion 2: A strategy may pass, and must pass where no valid bid exists. -> "Pass if capacity is short or the ceiling does not exceed cost."
