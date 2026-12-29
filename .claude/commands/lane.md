---
description: Activate LANE (lite session card, experimental) — AI-native SDLC workflow for this project
---

The SessionStart hook already put the LANE session card in your context (it starts with
"LANE (lite):"): the thesis, where you are, the exact next step, the effective policy, and the
rules lane enforces. Read every line. Only if it is not there, run `lane orient`.

Then tell the human, in plain English, where things stand and the one command that comes next.
If the next step is a human gate (`lane approve`) or a done task, ask them to run it in their
own terminal and reply "continue" — then stop.

From here on: most `lane` commands end with `Next:` — do it. If there is none, or you are
unsure, run `lane`. Before a judgment call at the edges (an ambiguous acceptance criterion,
borderline TDD, whether to raise a gate), read `lane philosophy` in full. Pull the manual one
slice at a time when you need it: `lane playbook sections`.
