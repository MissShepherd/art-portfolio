

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/2.6B1t18-m.js","_app/immutable/chunks/scheduler.DILl8fes.js","_app/immutable/chunks/index.DYDsViEb.js","_app/immutable/chunks/Footer.SQCFhww7.js","_app/immutable/chunks/authStore.BqUI5qnD.js","_app/immutable/chunks/index.HIdQ56Y-.js"];
export const stylesheets = ["_app/immutable/assets/Footer.DMtKpzsR.css"];
export const fonts = [];
