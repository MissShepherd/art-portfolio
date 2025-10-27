import { c as create_ssr_component, v as validate_component, b as each, d as add_attribute, e as escape } from "../../../chunks/ssr.js";
import { u as user, H as Header, N as Navbar, F as Footer } from "../../../chunks/Footer.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  const images = [
    {
      src: "https://i.ibb.co/D9m2NT9/XOTM-Neo.png",
      alt: "Image 1",
      title: "XOTM Neo"
    },
    {
      src: "https://i.ibb.co/5cByz4C/Price-for-Rei-Nekinian.png",
      alt: "Image 2",
      title: "Price for Rei"
    },
    {
      src: "https://i.ibb.co/gmzcJRH/Spaceisawesome-Headshot.png",
      alt: "Image 3",
      title: "Space is Awesome"
    },
    {
      src: "https://i.ibb.co/5R0k744/ARC-SURVEY-011-Something-went-wrong.png",
      alt: "Image 4",
      title: "ARC Survey Error"
    },
    {
      src: "https://i.ibb.co/HdnLNpG/Secret-Santa-Xayjack.png",
      alt: "Image 5",
      title: "Secret Santa Xayjack"
    },
    {
      src: "https://i.ibb.co/0YCBzCz/Taffy-Birthday.png",
      alt: "Image 6",
      title: "Taffy Birthday"
    },
    {
      src: "https://i.ibb.co/TKrwHQg/XOTM-Tara.png",
      alt: "Image 7",
      title: "XOTM Tara"
    },
    {
      src: "https://i.ibb.co/hV3p0rr/XOTM-VIOLET.png",
      alt: "Image 8",
      title: "XOTM Violet"
    },
    {
      src: "https://i.ibb.co/nrVXXSX/Mashle-Icon-Lilli.png",
      alt: "Image 9",
      title: "Mashle Icon Lilli"
    },
    {
      src: "https://i.ibb.co/5MmB2hX/Mashle-Icon-Renus.png",
      alt: "Image 10",
      title: "Mashle Icon Renus"
    },
    {
      src: "https://i.ibb.co/Ssn2CgR/Mashle-Icon-Svenby.png",
      alt: "Image 11",
      title: "Mashle Icon Svenby"
    },
    {
      src: "https://i.ibb.co/tZxrzpC/Lamb-Idle-Renus-gif.gif",
      alt: "Image 12",
      title: "Lamb Idle Renus"
    },
    {
      src: "https://i.ibb.co/cxSwcJd/Lamb-idle-Skully-gif.gif",
      alt: "Image 13",
      title: "Lamb Idle Skully"
    }
  ];
  let isAdminLoggedIn = false;
  user.subscribe((state) => {
    isAdminLoggedIn = state.isAdmin;
  });
  return `${validate_component(Header, "Header").$$render($$result, {}, {}, {})} ${validate_component(Navbar, "Navbar").$$render($$result, {}, {}, {})} <div class="container"><h1 data-svelte-h="svelte-1sno6ln">Image Gallery</h1> ${isAdminLoggedIn ? `<button class="upload-button" data-svelte-h="svelte-1f91m5x">Upload Image</button>` : ``} <div class="gallery">${each(images, ({ src, alt, title }) => {
    return `<div class="gallery-item"><img${add_attribute("src", src, 0)}${add_attribute("alt", alt, 0)} class="gallery-image"> <div class="gallery-text"><h2>${escape(title)}</h2></div> </div>`;
  })}</div></div> ${validate_component(Footer, "Footer").$$render($$result, {}, {}, {})}`;
});
export {
  Page as default
};
