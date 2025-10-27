import adapter from '@sveltejs/adapter-vercel';
import sveltePreprocess from 'svelte-preprocess';

const config = {
  preprocess: sveltePreprocess(), // Use the default export

  kit: {
    adapter: adapter(),
    // other options...
  },
};

export default config;
