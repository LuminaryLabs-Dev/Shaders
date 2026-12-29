# Creature Surfaces

Characters and Creatures / Creature Surfaces · 0.1.19

2133 shaders in 7 families. 10 legacy entries are preserved for compatibility.

- Eyes — 389 shaders, starting with #87
- Dragon scales — 443 shaders, starting with #302
- Ribs and shells — 367 shaders, starting with #2216
- Living tissue — 454 shaders, starting with #65
- Hive cells — 462 shaders, starting with #2764
- Animal markings — 8 shaders, starting with #239
- Feathers and fur — 10 shaders, starting with #217

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs creature-surfaces ./creature-surfaces 0.1.19

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
