# Game shader packs

Browse the [shader gallery](https://luminarylabs.dev/shaders/) and open **Library**. Choose a category, pack and family. The arrows stay within the selection. **Show this family** narrows the view to relatives of the current shader.

The [pack directory](../catalog/packs.json) comes from versioned manifests. Each shader has one primary family. Families describe a use or a related visual technique. They do not guarantee an identical shader program, runtime cost or interchangeable parameters. Original numeric URLs stay valid. Counts and current versions are listed in the directory.

## Extract one pack

Download [extract-pack.mjs](../exporters/extract-pack.mjs) as a standalone script. Use Node 18 or newer with access to raw.githubusercontent.com. Give it a pack ID, a new folder and optionally a version.

    node extract-pack.mjs ocean-essentials ./ocean-essentials 0.1.0

From this repository use `node exporters/extract-pack.mjs` with the same arguments. Omit the version to use the current one. The extractor fetches the published pack lock, reads its pinned catalog, verifies source and dependency hashes and writes only the selected members. Some archive files contain records from multiple packs. No repository clone, package install, account or paid review is required.

Serve the extracted folder over HTTP and follow its README. It contains individual GLSL fragments, the WebGL 2 adapter and runtime, shader metadata, available production recipes, preset defaults and exact shared dependencies. Individual fragments can require the supplied runtime. The mesh and feedback paths have different requirements.

## Status

All initial packs are **extractable**. These are development versions. Licensing remains unresolved. Legacy entries are retained for compatibility and identified in the manifest. Review rights, target hardware, supported surfaces, documentation and buyer experience before authorizing a product release. Do not infer sales approval from a public gallery listing.

## Version policy

Append immutable versions under each pack's versions folder. Existing snapshots reference a fixed source commit and catalog hash. Reclassification requires an explicit migration. Allocation hints and related structures are advisory. The factory halts on missing sources, duplicate membership or unresolved metadata. The embedded viewer uses only the release pointer, with no background build job.

## Initial directory

See the [live index](../catalog/packs.json) for current counts. The following entries describe version 0.1.0.

| Category | Pack ID | Shaders | Families | Legacy |
| --- | --- | ---: | ---: | ---: |
| Animation and Deformation | [kinetic-forms](./kinetic-forms/manifest.json) | 170 | 5 | 2 |
| Atmosphere | [sky-and-clouds](./sky-and-clouds/manifest.json) | 368 | 5 | 4 |
| Atmosphere | [vapors](./vapors/manifest.json) | 100 | 2 | 1 |
| Characters and Creatures | [costume](./costume/manifest.json) | 445 | 6 | 5 |
| Characters and Creatures | [creature-surfaces](./creature-surfaces/manifest.json) | 498 | 7 | 10 |
| Decals and Markings | [insignia](./insignia/manifest.json) | 113 | 3 | 0 |
| Destruction | [breakage](./breakage/manifest.json) | 226 | 3 | 1 |
| Energy and Magic | [electrical-effects](./electrical-effects/manifest.json) | 222 | 4 | 0 |
| Energy and Magic | [shield-effects](./shield-effects/manifest.json) | 181 | 2 | 0 |
| Energy and Magic | [spellcraft](./spellcraft/manifest.json) | 347 | 3 | 0 |
| Environmental Effects | [scene-backdrops](./scene-backdrops/manifest.json) | 106 | 3 | 1 |
| Environmental Effects | [weather](./weather/manifest.json) | 34 | 4 | 3 |
| Fire and Smoke | [fire-effects](./fire-effects/manifest.json) | 186 | 5 | 1 |
| Gameplay Feedback | [combat-feedback](./combat-feedback/manifest.json) | 327 | 3 | 0 |
| Gameplay Feedback | [targeting](./targeting/manifest.json) | 256 | 3 | 0 |
| Procedural Geometry | [built-spaces](./built-spaces/manifest.json) | 680 | 8 | 1 |
| Procedural Geometry | [math-forms](./math-forms/manifest.json) | 119 | 6 | 7 |
| Lighting | [light-effects](./light-effects/manifest.json) | 260 | 5 | 8 |
| Materials | [architectural-finishes](./architectural-finishes/manifest.json) | 605 | 10 | 1 |
| Materials | [forged-surfaces](./forged-surfaces/manifest.json) | 693 | 8 | 8 |
| Materials | [gems-and-relics](./gems-and-relics/manifest.json) | 758 | 8 | 8 |
| Reflections and Optics | [glass-and-lenses](./glass-and-lenses/manifest.json) | 163 | 5 | 6 |
| Reflections and Optics | [optical-patterns](./optical-patterns/manifest.json) | 36 | 5 | 3 |
| Particles | [motion-trails](./motion-trails/manifest.json) | 229 | 4 | 0 |
| Particles | [particle-fields](./particle-fields/manifest.json) | 203 | 4 | 5 |
| Post-processing | [screen-effects](./screen-effects/manifest.json) | 3 | 2 | 0 |
| Space | [orbital-bodies](./orbital-bodies/manifest.json) | 311 | 5 | 0 |
| Space | [stellar](./stellar/manifest.json) | 111 | 5 | 5 |
| Stylization | [ornament](./ornament/manifest.json) | 28 | 4 | 3 |
| Stylization | [print-studio](./print-studio/manifest.json) | 168 | 6 | 2 |
| Technical and Debug | [field-visuals](./field-visuals/manifest.json) | 46 | 6 | 11 |
| Terrain | [frozen-ground](./frozen-ground/manifest.json) | 228 | 3 | 4 |
| Terrain | [landforms](./landforms/manifest.json) | 553 | 8 | 11 |
| Transitions | [portals](./portals/manifest.json) | 190 | 4 | 1 |
| UI and HUD | [instruments](./instruments/manifest.json) | 533 | 6 | 0 |
| UI and HUD | [tactical-maps](./tactical-maps/manifest.json) | 180 | 2 | 0 |
| Vegetation | [foliage](./foliage/manifest.json) | 688 | 6 | 5 |
| Vegetation | [garden](./garden/manifest.json) | 329 | 4 | 9 |
| Water | [fluid-effects](./fluid-effects/manifest.json) | 235 | 5 | 2 |
| Water | [ocean-essentials](./ocean-essentials/manifest.json) | 620 | 8 | 8 |
