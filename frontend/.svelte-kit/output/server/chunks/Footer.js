import { c as create_ssr_component, a as subscribe, b as each, d as add_attribute, e as escape } from "./ssr.js";
import { w as writable } from "./index.js";
const user = writable({ isLoggedIn: false, isAdmin: false, username: "" });
const Navbar = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $user, $$unsubscribe_user;
  $$unsubscribe_user = subscribe(user, (value) => $user = value);
  let loggedInUser;
  let links = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
    { name: "Price List", path: "/pricelist" },
    { name: "About Me", path: "/about" }
  ];
  {
    loggedInUser = $user;
  }
  $$unsubscribe_user();
  return `<nav class="navbar"> <ul class="nav-links">${each(links, (link) => {
    return `<li><a${add_attribute("href", link.path, 0)}>${escape(link.name)}</a> </li>`;
  })}</ul>  ${loggedInUser.isAdmin ? `<div class="upload-btn-container" data-svelte-h="svelte-gh27te"><label class="upload-btn">Upload Image
        <input type="file" accept="image/*"></label></div>` : ``}  <div class="auth-btns"><button class="auth-btn" data-svelte-h="svelte-f2zog0">Login</button> <button class="auth-btn" data-svelte-h="svelte-jddvkg">Register</button></div></nav>`;
});
const Header = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { imageSrc = "/images/header/Protopliance Tile Regulus tiled-modified.png" } = $$props;
  let { altText = "Header Image" } = $$props;
  if ($$props.imageSrc === void 0 && $$bindings.imageSrc && imageSrc !== void 0) $$bindings.imageSrc(imageSrc);
  if ($$props.altText === void 0 && $$bindings.altText && altText !== void 0) $$bindings.altText(altText);
  return `  <header class="header"><img${add_attribute("src", imageSrc, 0)}${add_attribute("alt", altText, 0)} class="header-image"></header>`;
});
const Footer = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { text = "© 2024 Your Company. All rights reserved." } = $$props;
  if ($$props.text === void 0 && $$bindings.text && text !== void 0) $$bindings.text(text);
  return `  <footer><p>${escape(text)}</p> <ul data-svelte-h="svelte-w09ycp"><a href="#about">About</a> <a href="https://linktr.ee/lillicherry" target="_blank" rel="noopener noreferrer">Contact</a></ul></footer>`;
});
export {
  Footer as F,
  Header as H,
  Navbar as N,
  user as u
};
