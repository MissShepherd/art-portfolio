

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.BjHiaK9o.js","_app/immutable/chunks/scheduler.DILl8fes.js","_app/immutable/chunks/index.DYDsViEb.js"];
export const stylesheets = [];
export const fonts = [];
