export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.png","images/examples/B2 - Wolle.png","images/examples/Mashle Icon - Lilli.png","images/examples/Price for Rei Nekinian.png","images/examples/XOTM - Neo.png","images/Gallery/ARC SURVEY 011 - Something went wrong.png","images/Gallery/Lamb Idle - Renus gif.gif","images/Gallery/Lamb idle - Renus.png","images/Gallery/Lamb idle - Skully gif.gif","images/Gallery/Lamb idle - Skully.png","images/Gallery/Mashle Icon - Renus.png","images/Gallery/Mashle Icon - Svenby.png","images/Gallery/Pilot floating.png","images/Gallery/Secret Santa Xayjack.png","images/Gallery/Spaceisawesome Headshot.png","images/Gallery/Taffy Birthday.png","images/Gallery/XOTM - Tara.png","images/Gallery/XOTM - VIOLET.png","images/header/Protopliance Tile Regulus tiled-modified.png","images/header/Protopliance Tile Regulus tiled.png","images/icons/icons8-art-book-100.png","images/icons/icons8-clouds-100.png","images/icons/icons8-deviantart-100.png","images/icons/icons8-fur-affinity-is-the-internet's-largest-online-gallery-for-art-work-72.png","images/icons/icons8-instagram-100.png","images/icons/icons8-ko-fi-100.png","images/icons/icons8-kuromi-100.png","images/icons/icons8-paint-palette-100.png","images/icons/icons8-tiktok-100.png","images/icons/icons8-twitch-100.png","images/icons/icons8-twitter-circled-100.png"]),
	mimeTypes: {".png":"image/png",".gif":"image/gif"},
	_: {
		client: {"start":"_app/immutable/entry/start.B0t7v3wW.js","app":"_app/immutable/entry/app.Ca1diXCg.js","imports":["_app/immutable/entry/start.B0t7v3wW.js","_app/immutable/chunks/entry.BQzVrO0s.js","_app/immutable/chunks/scheduler.DILl8fes.js","_app/immutable/chunks/index.HIdQ56Y-.js","_app/immutable/entry/app.Ca1diXCg.js","_app/immutable/chunks/scheduler.DILl8fes.js","_app/immutable/chunks/index.DYDsViEb.js"],"stylesheets":[],"fonts":[],"uses_env_dynamic_public":false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js')),
			__memo(() => import('./nodes/7.js'))
		],
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/about",
				pattern: /^\/about\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/gallery",
				pattern: /^\/gallery\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/pricelist",
				pattern: /^\/pricelist\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/register",
				pattern: /^\/register\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 7 },
				endpoint: null
			}
		],
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
