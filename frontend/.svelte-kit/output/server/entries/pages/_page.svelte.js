import { c as create_ssr_component, o as onDestroy, v as validate_component, e as escape } from "../../chunks/ssr.js";
import { u as user, H as Header, N as Navbar, F as Footer } from "../../chunks/Footer.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let isAdminLoggedIn = false;
  let username = "";
  const unsubscribe = user.subscribe((state) => {
    isAdminLoggedIn = state.isAdmin;
    username = state.username;
  });
  onDestroy(() => {
    unsubscribe();
  });
  return `${validate_component(Header, "Header").$$render($$result, {}, {}, {})} ${validate_component(Navbar, "Navbar").$$render($$result, {}, {}, {})} <main><h1 data-svelte-h="svelte-1gnog6y">Welcome to My Art Portfolio</h1> ${username ? `<p>Hello, ${escape(username)}! Thank you for visiting.</p>` : `<p data-svelte-h="svelte-pd1e6h">I&#39;m [Your Name], a passionate digital artist dedicated to creating unique and immersive experiences through art.</p>`} <p data-svelte-h="svelte-1rbtlo4">Explore my portfolio, discover my latest works, and find out more about my artistic journey. Your support means everything!</p> <p data-svelte-h="svelte-4ftp5k">Your advertisement could be here.</p> <img src="/images/examples/Mashle Icon - Lilli.png" alt="A digital artwork representing the character Lilli from Mashle." class="centered-image"> ${isAdminLoggedIn ? `<div class="admin-section"><h2 data-svelte-h="svelte-1vic2c2">Admin Actions</h2> <p data-svelte-h="svelte-xlxx9z">As an admin, you can manage your portfolio.</p> <button data-svelte-h="svelte-m42cwh">Manage Artworks</button></div>` : ``}</main> ${validate_component(Footer, "Footer").$$render($$result, {}, {}, {})}`;
});
export {
  Page as default
};
