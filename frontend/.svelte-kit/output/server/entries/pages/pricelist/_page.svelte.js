import { c as create_ssr_component, d as add_attribute, e as escape, v as validate_component } from "../../../chunks/ssr.js";
import { H as Header, N as Navbar, F as Footer } from "../../../chunks/Footer.js";
const Card = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { title = "Card Title" } = $$props;
  let { description = "This is a description of the card." } = $$props;
  let { imageUrl = "" } = $$props;
  let { price = "$0.00" } = $$props;
  if ($$props.title === void 0 && $$bindings.title && title !== void 0) $$bindings.title(title);
  if ($$props.description === void 0 && $$bindings.description && description !== void 0) $$bindings.description(description);
  if ($$props.imageUrl === void 0 && $$bindings.imageUrl && imageUrl !== void 0) $$bindings.imageUrl(imageUrl);
  if ($$props.price === void 0 && $$bindings.price && price !== void 0) $$bindings.price(price);
  return `<div class="card">${imageUrl ? `<img class="image"${add_attribute("src", imageUrl, 0)}${add_attribute("alt", title, 0)}>` : ``} <div class="content"><h2 class="title">${escape(title)}</h2> <p class="description">${escape(description)}</p> <p class="price">${escape(price)}</p></div></div>`;
});
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  return `${validate_component(Header, "Header").$$render($$result, {}, {}, {})} ${validate_component(Navbar, "Navbar").$$render($$result, {}, {}, {})} <main><h1 data-svelte-h="svelte-3l3vbb">Art Commissions</h1> <div class="card-container">${validate_component(Card, "Card").$$render(
    $$result,
    {
      title: "Icons",
      description: "A simple icon of your character.",
      imageUrl: "https://i.ibb.co/nrVXXSX/Mashle-Icon-Lilli.png",
      price: "$15.00"
    },
    {},
    {}
  )} ${validate_component(Card, "Card").$$render(
    $$result,
    {
      title: "Headshot",
      description: "A detailed headshot of your character.",
      imageUrl: "https://i.ibb.co/gmzcJRH/Spaceisawesome-Headshot.png",
      price: "$15.00"
    },
    {},
    {}
  )} ${validate_component(Card, "Card").$$render(
    $$result,
    {
      title: "Halfbody",
      description: "A halfbody illustration capturing your character's features.",
      imageUrl: "https://i.ibb.co/D9m2NT9/XOTM-Neo.png",
      price: "$25.00"
    },
    {},
    {}
  )} ${validate_component(Card, "Card").$$render(
    $$result,
    {
      title: "Fullbody",
      description: "A complete fullbody drawing of your character.",
      imageUrl: "https://i.ibb.co/5cByz4C/Price-for-Rei-Nekinian.png",
      price: "$30.00"
    },
    {},
    {}
  )} ${validate_component(Card, "Card").$$render(
    $$result,
    {
      title: "Stickers",
      description: "Custom stickers of your character.",
      imageUrl: "https://i.ibb.co/1mvKL6m/B2-Wolle.png",
      price: "$5.00 each"
    },
    {},
    {}
  )} ${validate_component(Card, "Card").$$render(
    $$result,
    {
      title: "Animation",
      description: "A animated for your character design.",
      imageUrl: "https://i.ibb.co/tZxrzpC/Lamb-Idle-Renus-gif.gif",
      price: "$5.00 per frame"
    },
    {},
    {}
  )}</div></main> ${validate_component(Footer, "Footer").$$render($$result, {}, {}, {})}`;
});
export {
  Page as default
};
