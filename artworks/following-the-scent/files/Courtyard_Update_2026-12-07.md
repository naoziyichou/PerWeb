# Courtyard pass 3 — 2026-12-07

The central house is now hollow, with aligned front and rear openings, each 3.2 m wide and 2.45 m high. Both pairs of door leaves are permanently open outward; they have matching colliders outside the passage. The old solid barn box, full-width foundation slab and closed-door visual are removed. Side walls and split front/rear walls retain movement and vision blocking. The floor is visually flush with the yard, and paths connect both doors to the courtyard circuit. Roof and existing windows are retained.

Edited project: AI项目/ai项目_m1. Reload scenes/greybox_map.tscn or main.tscn to see the saved changes. world_builder.gd generates the hollow wall structure; courtyard_details.gd generates trim, open leaves and paths, so rebuilding the map retains the changes.

Validation on the saved scene:
- Six capsule sweeps PASS: three lanes in each direction through the entire house; probe radius 0.4 m exceeds the actual dog radius 0.35 m.
- Clear front-to-back vision ray PASS; side wall still blocks sight PASS.
- House interior reachable from seeker spawn; all 11 old hiding spots reachable. Clearance graph reached 2,040 grid cells.
- Four shed doorways and interior turn aisles remain traversable.
- All hiding/spawn clearance checks and saved-scene verification PASS.
- Existing game self-test: 48 checks, 0 failed.

The engine still emits existing resource cleanup messages when the self-test exits, and the restricted preview process reports an unavailable user shader cache. Neither prevents these checks or the Forward+ preview render.

Images are actual Godot renders. No AI rules, round timing, spawn positions, or gameplay camera settings were changed.
