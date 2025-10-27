import { c as create_ssr_component, v as validate_component, b as each, d as add_attribute, e as escape } from "../../../chunks/ssr.js";
import { H as Header, N as Navbar, F as Footer } from "../../../chunks/Footer.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  const links = [
    {
      name: "Art Channel",
      url: "https://t.me/LilliCherryArt",
      icon: "https://i.ibb.co/yqwyM5t/icons8-paint-palette-100.png"
    },
    {
      name: "Toyhouse",
      url: "https://toyhou.se/LilliCherry",
      icon: "https://i.ibb.co/k0KvnPq/icons8-art-book-100.png"
    },
    {
      name: "Ko-fi",
      url: "https://ko-fi.com/lillicherry",
      icon: "https://i.ibb.co/LgX3PsQ/icons8-ko-fi-100.png"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/smoldroplet",
      icon: "https://i.ibb.co/m5G3RbX/icons8-instagram-100.png"
    },
    {
      name: "Twitter",
      url: "http://twitter.com/smoldroplet",
      icon: "https://i.ibb.co/wdnRWZJ/icons8-twitter-circled-100.png"
    },
    {
      name: "Bluesky",
      url: "https://bsky.app/profile/lillicherry.bsky.social",
      icon: "https://i.ibb.co/37L2YM5/icons8-clouds-100.png"
    },
    {
      name: "DeviantArt",
      url: "https://www.deviantart.com/lillicherry",
      icon: "https://i.ibb.co/tDTNKRr/icons8-deviantart-100.png"
    },
    {
      name: "Fur Affinity",
      url: "https://www.furaffinity.net/user/lillicherry/",
      icon: "https://i.ibb.co/BfqbtgG/icons8-fur-affinity-is-the-internet-s-largest-online-gallery-for-art-work-72.png"
    }
  ];
  return `${validate_component(Header, "Header").$$render($$result, {}, {}, {})} ${validate_component(Navbar, "Navbar").$$render($$result, {}, {}, {})} <div class="about-me"><h1 data-svelte-h="svelte-hbz7zl">About Me</h1> <p data-svelte-h="svelte-uk1kk3">Hi! I&#39;m [Your Name]. I&#39;m passionate about [your interests or profession].</p> <div class="links">${each(links, ({ name, url, icon }) => {
    return `<a class="link"${add_attribute("href", url, 0)} target="_blank" rel="noopener noreferrer"><img${add_attribute("src", icon, 0)}${add_attribute("alt", `${name} icon`, 0)}> ${escape(name)} </a>`;
  })}</div></div> ${validate_component(Footer, "Footer").$$render($$result, {}, {}, {})}`;
});
export {
  Page as default
};
