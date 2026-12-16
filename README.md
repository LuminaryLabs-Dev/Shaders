# Luminary Shaders

Standalone ES modules for 1,000 gallery works with 2,000 screen and mesh variants. Serve this directory over HTTPS or localhost. The SDK needs WebGL 2, secure-context Web Crypto and modern fetch cancellation. Multipass assets need EXT_color_buffer_float.

```js
import {Shaders} from './index.js';
const library = await Shaders.create();
const asset = await library.load(811, {variant:'mesh'});
const gl = document.querySelector('canvas').getContext('webgl2', {alpha:false,antialias:false});
const effect = asset.create(gl);
function render(t) {
  effect.draw(gl.drawingBufferWidth,gl.drawingBufferHeight,t/1000,1,false,{surface:'sphere',yaw:t/3000});
  requestAnimationFrame(render);
}
requestAnimationFrame(render);
```

Stop the animation before calling effect.dispose(). Recreate the effect on context restoration. The variant option accepts screen or mesh. Omit it to keep the original default for existing SDK clients. In the viewer, Screen uses the screen variant and Skybox projects that variant. Sphere, Cube and Plane use actual triangle meshes and the mesh program. Download uses the active variant. The existing Unity beta supports the original screen version of Ion Vortex.

## Paired artwork

One ID and one integrity-checked source describe a pair. The SDK assembles the selected variant before compilation. Every catalog entry declares both adapters in variants. The profile field identifies the default path.

- 799 original screen effects keep their native image pass. Their UV relief adapter evaluates the original artwork at mesh UVs and adds derivative-based relief and view-dependent lighting. The 22 feedback simulations retain their separate state updates. These adaptations are UV materials. The artwork may contain a scene, a visible UV seam or baked lighting.
- 11 original mesh materials keep their authored shaders and gain an animated full-frame planar sampling adapter.
- IDs 811 through 1000 are the Atelier series. Each pairs two of 20 procedural fields with a distinct blend, animation, finish and palette. The screen branch composes and animates a full-frame sample. The mesh branch evaluates the fields on the object's 3D coordinates with tangent-space relief, varying roughness and view lighting. No engine dependency is required.

WebGL exports contain the vertex and fragment stages, plus update stages for feedback. Mesh attributes use position at location 0, normal at 1, and UV at 2. Supply uResolution, uTime, uQuality, uAngles (yaw, pitch), uOffset, uTurn, uLight (0 unlit, 1 studio, 2 outdoor), uZoom and uTiling. Set uZoom and uTiling to 1 initially. The provided vertex stage assumes a centered, unit-scale model. Use your engine's transforms when adapting arbitrary meshes. GLSL downloads are source modules for the SDK host.
 Use library.catalog() for browsing or library.load(id,{signal}) to request one page and its dependencies. The optional base and fallback URLs must end in a slash. Pin an immutable commit and supply indexHash for the catalog index. The SDK checks SHA-256 for every referenced page and source. Shared helpers are flat and may not include another module.

## Distribution and rights

Source lineage is LuminaryLabs-Dev/Website at e0417bb4110e29a4a0c33fe09851d7dc3df857ac under shader/. Existing gallery provenance is preserved. Redistribution and reuse terms are unresolved. This repository grants no additional license. Check authorization before reuse or third-party distribution.

## Tidal Iridescence

Load ID 810 (LL-SH-00810) for an animated object-space material. The mesh profile uses the SDK sphere. For a custom mesh, use the tidalSurface function in library/810.glsl with object-space position, normal and view direction. It returns linear base color, object-space normal, roughness, metallic and emission. The studio lighting and sphere adapter are separate from the material function.

## Output support

webglBundle(asset) produces the shader stages, including the simulation pass where applicable. The runtime supplies uniforms and buffers. unityArchive(asset,speed) is an experimental unlit UV export for the pinned Ion Vortex source and version 1 portable recipes. Import into Unity URP and use the generated editor menu to build a demo asset set. No Unity editor certification. converter/portable.js emits GLSL, HLSL and experimental Godot spatial shader text from validated operations. Arbitrary gallery GLSL has no automatic conversion guarantee.

## Verification

Run node --test tests/*.test.js with Node 24. See viewer/README.md for the distribution workflow. Check both variants before every release. For example, in a clean output directory on Linux with Mesa GLES 3 and Python Pillow use the following commands.

```sh
node tests/export-pairs.mjs /tmp/shader-stages
GALLIUM_DRIVER=softpipe LOD=1 python tests/offscreen.py /tmp/shader-stages /tmp/shader-results 1 1000 64 64
python tests/render-pairs.py 811 811 /tmp/browser-results
```

The EGL pass uses the exported GLSL ES stages, two times, high and standard settings and a sphere. LOD=1 selects a smaller sphere. STATE_SIZE can reduce the simulation resolution for smoke tests. The Playwright pass uses the browser SDK. Recheck low-variation center samples over the entire frame and across time. Neither test certifies an engine import or hardware performance.

Historical migration only follows. Rebuild the original migration in a clean checkout using node tools/migrate.js /path/to/original/shader. This replaces generated catalog pages. Keep the original source tree available for comparison.

For tests/parity.py, serve the original gallery under /baseline/ and SDK under /Shaders/ at localhost port 8123 on 127.0.0.1. Set CHROME to a Chromium executable and install Python Playwright. The comparison reads RGBA8 at 96×54 at 0 and 0.14 seconds. See tests/baseline.json for the measured differences. The first pass found invalid expressions in 131 and 142, repaired during migration. The six non-exact results use byte-identical shader sources and wrapper. This sample does not establish device performance or full-motion parity.
