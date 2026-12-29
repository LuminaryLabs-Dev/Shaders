import {studio} from './studio.js';
import {createExperience,prepareExperience,categories,validateCatalog,orderCatalog,resolveId} from '../index.js';
import markup from './controls.html';
import styles from './gallery.css';
import { createLibrary,variantFor } from '../index.js';

export async function open({ base, fallback, indexHash, signal }) {
  const library = await createLibrary({ base, fallback, indexHash, timeout: 5500, signal });
  const rows = library.directory();
  return { rows, organization:library.organization, text: library.text, ensure:library.ensure, filters:library.filters };
}
export function mount(host, data, lifetime) {
  const root2 = host.shadowRoot;
  const page = host.hasAttribute("gallery");
  root2.innerHTML = "<style>" + styles + "</style>" + markup;
  const listen = (target, event, handler) => target.addEventListener(event, handler, { signal: lifetime });
  const notify = (name, detail) => host.dispatchEvent(new CustomEvent(name, { detail, bubbles: true }));
  const requested = () => host.getAttribute("shader-id") ?? (page ? new URL(location.href).searchParams.get("shader-id") : null);
  const $ = (id) => root2.querySelector("#" + id), canvas = $("view"), status = $("status"), prev = $("prev"), next = $("next"), toggle = $("filter-toggle"), panel = $("filter-panel"), cat = $("category"), tag = $("tag"), sort = $("sort"), count = $("count"), description = $("description"), qualitySelect = $("quality");
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: true, powerPreference: "low-power" }), reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cookieName = "luminary_shader_id";
  let catalog = [], ordered = [], current = null, desired = null, request, generation = 0, frame = 0, start = 0, last = -Infinity, scale = 1, quality = 1, autoSlow = 0, hiddenAt = null;
  const PRELOAD_COUNT = 2, experienceCache = /* @__PURE__ */ new Map(), preloadJobs = /* @__PURE__ */ new Map();
  let preloadQueue = [], preloadRunning = false, activePreloadJob = null;
  let getText;
  let variant = "screen";
  const controls = studio(root2, gl, canvas, () => current, wake, lifetime, (surface) => {
    const next2 = ["screen", "skybox"].includes(surface) ? "screen" : "mesh";
    if (next2 === variant) return;
    variant = next2;
    if (!catalog.length) return;
    abortPreloads();
    preloadJobs.clear();
    for (const entry of experienceCache.values()) if (entry.experience !== current) entry.experience.dispose();
    experienceCache.clear();
    if (desired) void select(desired, "replace", true);
  });
  const slower = $("playback-slower"), faster = $("playback-faster"), playbackToggle = $("playback-toggle");
  const MIN_INTERVAL = 0.025, MAX_INTERVAL = 2, SPEED_FACTOR = 0.75;
  let playbackInterval = 0.5, playing = false, playbackTimer = null, selecting = false;
  function clearPlaybackTimer() {
    if (playbackTimer !== null) clearTimeout(playbackTimer);
    playbackTimer = null;
  }
  function updatePlaybackUI() {
    const enabled = ordered.length > 1 && !!gl && !gl.isContextLost();
    const interval = playbackInterval.toFixed(3) + "s";
    slower.disabled = !enabled || playbackInterval >= MAX_INTERVAL;
    faster.disabled = !enabled || playbackInterval <= MIN_INTERVAL;
    playbackToggle.disabled = !enabled;
    slower.title = "Slower (Down Arrow) \xB7 " + interval;
    faster.title = "Faster (Up Arrow) \xB7 " + interval;
    playbackToggle.setAttribute("aria-pressed", String(playing));
    playbackToggle.setAttribute("aria-label", playing ? "Pause shader slideshow" : "Play shader slideshow");
    playbackToggle.title = (playing ? "Pause" : "Play") + " (Space) \xB7 " + interval;
  }
  function schedulePlayback() {
    clearPlaybackTimer();
    if (!playing || selecting || document.hidden || !panel.hidden || ordered.length < 2 || !gl || gl.isContextLost()) return;
    playbackTimer = setTimeout(() => {
      playbackTimer = null;
      void navigate(1, "replace");
    }, playbackInterval * 1e3);
  }
  function pausePlayback() {
    playing = false;
    clearPlaybackTimer();
    updatePlaybackUI();
  }
  function togglePlayback() {
    if (playing) {
      pausePlayback();
      return;
    }
    if (playbackToggle.disabled) return;
    playing = true;
    updatePlaybackUI();
    schedulePlayback();
  }
  function changePlayback(delta) {
    if (playbackToggle.disabled) return;
    const next2 = delta < 0 ? playbackInterval * SPEED_FACTOR : playbackInterval / SPEED_FACTOR;
    playbackInterval = Math.min(MAX_INTERVAL, Math.max(MIN_INTERVAL, next2));
    updatePlaybackUI();
    schedulePlayback();
  }
  slower.onclick = () => changePlayback(1);
  faster.onclick = () => changePlayback(-1);
  playbackToggle.onclick = togglePlayback;
  function remembered() {
    if (!page) return null;
    try {
      return document.cookie.split(";").map((s) => s.trim()).find((s) => s.startsWith(cookieName + "="))?.slice(cookieName.length + 1) ?? null;
    } catch {
      return null;
    }
  }
  function remember(id) {
    if (!page) return;
    try {
      document.cookie = cookieName + "=" + id + "; Path=/shaders/; Max-Age=31536000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
    } catch {
    }
  }
  function setUrl(id, mode) {
    if (!page) return;
    const url = new URL(location.href);
    url.searchParams.set("shader-id", String(id));
    if (url.href !== location.href) history[mode + "State"](null, "", url);
  }
  function resize() {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight), cap = current?.item.complexity === "advanced" ? 64e4 : 921600;
    const d = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(cap / (w * h))) * scale;
    const x = Math.max(1, Math.floor(w * d)), y = Math.max(1, Math.floor(h * d));
    if (canvas.width !== x || canvas.height !== y) {
      canvas.width = x;
      canvas.height = y;
    }
  }
  function draw(now) {
    if (!current || current.item.variant !== variant || document.hidden || gl.isContextLost() || now - last < 1e3 / 30 - 1) return;
    const elapsed = now - last;
    last = now;
    resize();
    current.draw(canvas.width, canvas.height, controls.clock(reduced.matches ? 0 : Math.max(0, (now - start) / 1e3)), quality, reduced.matches, current.mode === "mesh" ? controls.options() : {});
    controls.project();
    if (!current.remembered && !gl.isContextLost() && gl.getError() === gl.NO_ERROR) {
      current.remembered = true;
      remember(current.item.id);
    }
    if (qualitySelect.value === "auto" && Number.isFinite(elapsed)) {
      autoSlow = elapsed > 70 ? autoSlow + 1 : Math.max(0, autoSlow - 1);
      if (autoSlow >= 12) {
        scale = Math.max(0.48, scale * 0.85);
        quality = Math.max(0, quality - 0.25);
        autoSlow = 0;
      }
    }
  }
  function tick(now) {
    frame = 0;
    try {
      draw(now);
    } catch (e) {
      console.error(e);
      status.textContent = "Rendering interrupted. Select another shader.";
      return;
    }
    if (!document.hidden && !reduced.matches && current && !gl.isContextLost()) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (lifetime.aborted) return;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = -Infinity;
    if (!document.hidden) tick(performance.now());
  }
  function describe() {
    description.textContent=current?"#"+current.item.id+" · "+current.item.name:"";showPath();
  }
  function waitForIdle(signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException("Shader preload aborted", "AbortError"));
        return;
      }
      let handle = null;
      const idle = typeof requestIdleCallback === "function";
      const cleanup = () => signal?.removeEventListener("abort", abort);
      const finish = () => {
        cleanup();
        resolve();
      };
      const abort = () => {
        if (idle && handle !== null) cancelIdleCallback(handle);
        else if (handle !== null) clearTimeout(handle);
        cleanup();
        reject(new DOMException("Shader preload aborted", "AbortError"));
      };
      if (idle) handle = requestIdleCallback(finish, { timeout: 1200 });
      else handle = setTimeout(finish, 32);
      signal?.addEventListener("abort", abort, { once: true });
    });
  }
  function neighborItems(id) {
    const index = ordered.findIndex((x) => x.id === id);
    if (index < 0 || ordered.length < 2) return [];
    const result = [];
    for (const i of [(index + 1) % ordered.length, (index - 1 + ordered.length) % ordered.length]) {
      const item = ordered[i];
      if (item.id !== id && !result.some((x) => x.id === item.id)) result.push(item);
      if (result.length >= PRELOAD_COUNT) break;
    }
    return result;
  }
  function isPreloadTarget(id) {
    return !!current && neighborItems(current.item.id).some((x) => x.id === id);
  }
  async function preloadOne(job) {
    const { item, controller } = job, signal = controller.signal;
    try {
      await waitForIdle(signal);
      if (signal.aborted || !isPreloadTarget(item.id) || gl.isContextLost()) return null;
      await data.ensure(item,signal);signal.throwIfAborted();const paths = [...item.dependencies, item.source];
      const parts = await Promise.all(paths.map((path) => getText(path, signal, true)));
      if (signal.aborted || !isPreloadTarget(item.id) || gl.isContextLost()) return null;
      const asset = variantFor(item, parts.join("\n"), variant);
      const experience = await prepareExperience(gl, asset.item, asset.source, signal);
      if (signal.aborted || !isPreloadTarget(item.id) || gl.isContextLost()) {
        experience.dispose();
        return null;
      }
      const entry = { ...asset, experience };
      experienceCache.set(item.id, entry);
      return entry;
    } catch (e) {
      if (e.name !== "AbortError") console.warn("Shader preload failed for " + item.id, e);
      return null;
    }
  }
  async function pumpPreloads() {
    if (preloadRunning) return;
    preloadRunning = true;
    while (preloadQueue.length) {
      const job = preloadQueue.shift();
      activePreloadJob = job;
      let entry = null;
      try {
        entry = await preloadOne(job);
      } catch (e) {
        console.warn("Shader preload queue failed", e);
      } finally {
        job.resolve(entry);
        if (preloadJobs.get(job.item.id) === job) preloadJobs.delete(job.item.id);
        activePreloadJob = null;
        if (job.controller.signal.aborted && current && !document.hidden) {
          if (typeof queueMicrotask === "function") queueMicrotask(syncPreloads);
          else Promise.resolve().then(syncPreloads);
        }
      }
    }
    preloadRunning = false;
  }
  function queuePreload(item) {
    const controller = new AbortController();
    let resolve;
    const job = { item, controller, promise: new Promise((r) => {
      resolve = r;
    }), resolve: null };
    job.resolve = resolve;
    preloadJobs.set(item.id, job);
    preloadQueue.push(job);
    void pumpPreloads();
  }
  function prioritizePreload(id) {
    const job = preloadJobs.get(id);
    if (!job) return;
    const index = preloadQueue.indexOf(job);
    if (index > 0) {
      preloadQueue.splice(index, 1);
      preloadQueue.unshift(job);
    }
    if (activePreloadJob && activePreloadJob !== job) activePreloadJob.controller.abort();
  }
  function abortPreloads() {
    for (const job of preloadJobs.values()) job.controller.abort();
  }
  function syncPreloads() {
    if (!current || !gl || gl.isContextLost()) return;
    const neighbors = neighborItems(current.item.id), keep = /* @__PURE__ */ new Set([current.item.id, ...neighbors.map((x) => x.id)]);
    for (const [id, entry] of experienceCache) {
      if (!keep.has(id)) {
        if (entry.experience !== current) entry.experience.dispose();
        experienceCache.delete(id);
      }
    }
    for (const [id, job] of preloadJobs) if (!keep.has(id)) job.controller.abort();
    if (document.hidden) return;
    for (const item of neighbors) if (!experienceCache.has(item.id) && !preloadJobs.has(item.id)) queuePreload(item);
  }
  async function select(id, mode = "push", force = false) {
    const item = catalog.find((x) => x.id === id);
    if (!item || !gl) return;
    clearPlaybackTimer();
    selecting = true;
    desired = id;
    request?.abort();
    request = new AbortController();
    const signal = request.signal, token = ++generation;
    status.textContent = "";
    let candidate = null, candidateEntry = null, old = current, committed = false;
    try {
      if (!force) candidateEntry = experienceCache.get(id) || null;
      if (!candidateEntry && !force) {
        const pending = preloadJobs.get(id);
        if (pending) {
          prioritizePreload(id);
          candidateEntry = await pending.promise;
        }
      }
      if (token !== generation || gl.isContextLost()) return;
      if (!candidateEntry) {
        await data.ensure(item,signal);signal.throwIfAborted();const paths = [...item.dependencies, item.source];
        const parts = await Promise.all(paths.map((path) => getText(path, signal)));
        if (token !== generation || gl.isContextLost()) return;
        const asset = variantFor(item, parts.join("\n"), variant);
        candidateEntry = { ...asset, experience: createExperience(gl, asset.item, asset.source) };
      }
      if (token !== generation) {
        if (candidateEntry.experience !== old && !experienceCache.has(id)) candidateEntry.experience.dispose();
        return;
      }
      candidate = candidateEntry.experience;
      const previousEntry = experienceCache.get(id);
      current = candidate;
      current.remembered = false;
      scale = qualitySelect.value === "standard" ? 0.7 : 1;
      quality = qualitySelect.value === "standard" ? 0 : 1;
      autoSlow = 0;
      start = performance.now();
      resize();
      current.draw(canvas.width, canvas.height, 0, quality, reduced.matches, controls.options());
      const err = gl.getError();
      if (err !== gl.NO_ERROR) {
        current = old;
        if (candidate !== old) {
          if (experienceCache.get(id) === candidateEntry) experienceCache.delete(id);
          candidate.dispose();
        }
        candidate = null;
        throw Error("WebGL draw error " + err);
      }
      experienceCache.set(id, candidateEntry);
      if (old && old !== candidate && (!experienceCache.has(old.item.id) || old.item.id === id)) old.dispose();
      committed = true;
      controls.reset();
      remember(id);
      current.remembered = true;
      if (page) document.title = item.name + " \u2014 Luminary Labs";
      canvas.setAttribute("aria-label", item.name);
      setUrl(id, mode === "pop" ? "replace" : mode);
      describe();
      wake();
      syncPreloads();
      notify("shaderchange", { id: item.id, name: item.name });
    } catch (e) {
      if (token !== generation || e.name === "AbortError") {
        if (!committed && candidate && candidate !== old && !experienceCache.has(id)) candidate.dispose();
        return;
      }
      if (!committed && candidate && candidate !== old) {
        if (experienceCache.get(id)?.experience === candidate) experienceCache.delete(id);
        candidate.dispose();
        if (current === candidate) current = old;
      }
      console.error(e);
      status.textContent = "Shader unavailable. Use an arrow to continue.";
      if (current) wake();
    } finally {
      if (token === generation) {
        selecting = false;
        schedulePlayback();
      }
    }
  }
  function options(el, items, first) {
    el.replaceChildren(new Option(first, ""), ...items.map(([v, n]) => new Option(n, v)));
  }
  const packSelect=$('pack'),familySelect=$('family'),more=$('more'),trail=$('trail');
  let library=null,detailsReady=false,detailsTask=null;
  function matches(r){
    if(!library)return true;
    const x=library.routes.get(r.id);
    return (!cat.value||x.category.id===cat.value)&&(!packSelect.value||x.pack.id===packSelect.value)&&(!familySelect.value||x.family.id===familySelect.value);
  }
  function choices(el,list,first,selected){
    const sorted=list.slice().sort((x,y)=>x.name.localeCompare(y.name));
    options(el,sorted.map(p=>[p.id,p.name+' ('+(p.count??p.ids.length)+')']),first);
    if(selected&&sorted.some(p=>p.id===selected))el.value=selected;
  }
  function cascade(pack='',family=''){
    if(!library)return;
    const list=library.packs.filter(p=>!cat.value||p.category===cat.value);
    choices(packSelect,list,'All packs',pack);
    const group=list.find(p=>p.id===packSelect.value);
    choices(familySelect,group?.families||[],group?'All families':'Choose a pack first',family);
    familySelect.disabled=!group;
    tagOptions();
  }
  function tagOptions() {
    const previous=tag.value;
    const set=detailsReady?[...new Set(catalog.filter(matches).flatMap(r=>r.tags))].sort():[];
    options(tag,set.map(x=>[x,x.replaceAll('-',' ')]),'All techniques');
    if(set.includes(previous))tag.value=previous;
  }
  function showPath(){
    const path=library?.routes.get(current?.item.id);
    trail.textContent=path?[path.category.name,path.pack.name,path.family.name].join(' / '):'';
    $('match-family').disabled=!path;
  }
  function updateOrder({ choose = true } = {}) {
    ordered = orderCatalog(library?catalog.filter(matches):catalog, { tag: tag.value, sort: sort.value });
    count.textContent = ordered.length + " / " + catalog.length + " shaders";
    prev.disabled = next.disabled = ordered.length < 2;
    if (ordered.length < 2) pausePlayback();
    else {
      updatePlaybackUI();
      schedulePlayback();
    }
    if (!ordered.length) {
      status.textContent = "No matching shaders.";
      syncPreloads();
      return;
    }
    if (choose && !ordered.some((x) => x.id === desired)) select(ordered[0].id);
    else syncPreloads();
  }
  function navigate(delta, mode = "push") {
    if (!ordered.length) return;
    let i = ordered.findIndex((x) => x.id === desired);
    if (i < 0) i = delta > 0 ? -1 : 0;
    return select(ordered[(i + delta + ordered.length) % ordered.length].id, mode);
  }
  function openMenu(open2) {
    panel.hidden = !open2;
    toggle.setAttribute("aria-expanded", String(open2));
    if (open2) {
      describe();
      cat.focus();
    }
    schedulePlayback();
  }
  function resetFilters() {
    cat.value='';tag.value='';sort.value='catalog';cascade();updateOrder({choose:false});
  }
  prev.onclick=()=>navigate(-1);
  next.onclick=()=>navigate(1);
  toggle.onclick=async()=>{
    if(!library){
      toggle.disabled=true;
      try{
        library=await data.organization(lifetime);
        if(lifetime.aborted)return;
        choices(cat,[...library.groups.values()].filter(c=>c.count),'All categories');
        cascade();
      }catch(e){if(!lifetime.aborted)status.textContent='Library unavailable. Try again.';return}
      finally{toggle.disabled=false}
    }
    openMenu(panel.hidden);
  };
  more.ontoggle=async()=>{
    if(!more.open||detailsReady||detailsTask)return;
    tag.disabled=sort.disabled=true;
    $('index-state').textContent='Loading techniques…';
    try{
      detailsTask=data.filters(lifetime);
      await detailsTask;
      if(lifetime.aborted)return;
      detailsReady=true;tagOptions();
      $('index-state').textContent='';
      tag.disabled=sort.disabled=false;
    }catch(e){$('index-state').textContent='Close and reopen to retry.'}
    finally{detailsTask=null}
  };
  cat.onchange=()=>{tag.value='';cascade();updateOrder()};
  packSelect.onchange=()=>{
    const p=library.packs.find(x=>x.id===packSelect.value);
    if(p)cat.value=p.category;
    tag.value='';cascade(p?.id);updateOrder();
  };
  familySelect.onchange=()=>{tag.value='';tagOptions();updateOrder()};
  tag.onchange=sort.onchange=()=>updateOrder();
  $('match-family').onclick=()=>{
    const x=library?.routes.get(current?.item.id);
    if(!x)return;
    cat.value=x.category.id;tag.value='';cascade(x.pack.id,x.family.id);updateOrder();
  };
  $('clear').onclick=()=>{resetFilters();cat.focus()};
  $('done').onclick=()=>{openMenu(false);toggle.focus()};
  qualitySelect.onchange = () => {
    scale = qualitySelect.value === "standard" ? 0.7 : 1;
    quality = qualitySelect.value === "standard" ? 0 : 1;
    autoSlow = 0;
    wake();
    openMenu(false);
    toggle.focus();
  };
  listen(document, "pointerdown", (e) => {
    if (!panel.hidden && !e.composedPath().includes(panel) && !e.composedPath().includes(toggle)) openMenu(false);
  });
  async function copy() {
    if (!current) return;
    try {
      await navigator.clipboard.writeText(current.source);
      status.textContent = "Shader source copied";
      setTimeout(() => {
        if (status.textContent === "Shader source copied") status.textContent = "";
      }, 1400);
    } catch {
      status.textContent = "Copy unavailable in this browser.";
    }
  }
  listen(page ? window : root2, "keydown", (e) => {
    const target = e.composedPath()[0];
    if (e.defaultPrevented || host.getAttribute("controls") === "none") return;
    if (page && e.composedPath().some((x) => x instanceof HTMLElement && x.localName === "shader-viewer" && x !== host)) return;
    if (e.key === "Escape") {
      if (!panel.hidden) {
        openMenu(false);
        toggle.focus();
      } else if (page) location.assign("/");
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || ["SELECT", "INPUT", "TEXTAREA", "BUTTON"].includes(root2.activeElement?.tagName) && !panel.hidden) return;
    if (target?.isContentEditable || ["SELECT", "INPUT", "TEXTAREA"].includes(target?.tagName)) return;
    if (e.code === "Space" || e.key === " ") {
      e.preventDefault();
      togglePlayback();
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      changePlayback(e.key === "ArrowUp" ? -1 : 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      navigate(e.key === "ArrowLeft" ? -1 : 1);
    } else if (e.key.toLowerCase() === "c") copy();
  });
  if (page) listen(window, "popstate", () => {
    if (!catalog.length) return;
    const id = resolveId(catalog, new URL(location.href).searchParams.get("shader-id"), remembered());
    if (!ordered.some((r) => r.id === id)) resetFilters();
    select(id, "pop");
  });
  listen(window, "resize", wake);
  listen(document, "visibilitychange", () => {
    if (document.hidden) {
      clearPlaybackTimer();
      abortPreloads();
      hiddenAt = performance.now();
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    } else {
      if (hiddenAt !== null) {
        start += performance.now() - hiddenAt;
        hiddenAt = null;
      }
      wake();
      schedulePlayback();
      syncPreloads();
    }
  });
  listen(reduced, "change", () => {
    if (current && (current.mode === "multipass" || current.item.simulation)) select(current.item.id, "replace", true);
    else wake();
  });
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    request?.abort();
    abortPreloads();
    generation++;
    selecting = false;
    pausePlayback();
    current = null;
    experienceCache.clear();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    status.textContent = "Graphics context lost. Waiting for recovery.";
  });
  canvas.addEventListener("webglcontextrestored", () => {
    updatePlaybackUI();
    if (catalog.length) select(desired ?? catalog[0].id, "replace");
  });
  async function init() {
    if (!gl) {
      status.textContent = "WebGL 2 is unavailable on this device.";
      return;
    }
    try {
      getText = data.text;
      catalog = data.rows;
      options(cat, [], "All categories");
      tagOptions();
      updateOrder({ choose: false });
      toggle.disabled = false;
      await select(resolveId(catalog, requested(), remembered()), "replace");
      if (current && !lifetime.aborted && host.hasAttribute("autoplay")) togglePlayback();
    } catch (e) {
      console.error(e);
      status.textContent = "Shader catalog unavailable.";
    }
  }
  const observer = new ResizeObserver(wake);
  observer.observe(host);
  lifetime.addEventListener("abort", () => {
    observer.disconnect();
    clearPlaybackTimer();
    if (current && !experienceCache.has(current.item.id)) current.dispose();
    generation++;
    request?.abort();
    abortPreloads();
    if (frame) cancelAnimationFrame(frame);
    for (const entry of experienceCache.values()) entry.experience.dispose();
    experienceCache.clear();
    current = null;
    controls.dispose();
  }, { once: true });
  init();
  return {
    get id() {
      return current?.item.id ?? null;
    },
    select(id) {
      if (!ordered.some((item) => item.id === Number(id))) resetFilters();
      return select(resolveId(catalog, String(id), null));
    },
    surface(value) {
      controls.surface(value);
      wake();
    }
  };
}
