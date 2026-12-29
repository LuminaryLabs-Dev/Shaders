# Spellcraft

Energy and Magic / Spellcraft · 0.1.19

898 shaders in 3 families. 0 legacy entries are preserved for compatibility.

- Spell focus — 326 shaders, starting with #3749
- Elemental spells — 349 shaders, starting with #2193
- Alchemy vessels — 223 shaders, starting with #2194

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs spellcraft ./spellcraft 0.1.19

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
