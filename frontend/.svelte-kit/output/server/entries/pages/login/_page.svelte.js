import { c as create_ssr_component, d as add_attribute, e as escape } from "../../../chunks/ssr.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { currentUser } = $$props;
  let username = "";
  let isAdmin = false;
  if ($$props.currentUser === void 0 && $$bindings.currentUser && currentUser !== void 0) $$bindings.currentUser(currentUser);
  return `<div><input type="text" placeholder="Username" required aria-label="Username"${add_attribute("value", username, 0)}> <label><input type="checkbox" aria-label="Admin"${add_attribute("checked", isAdmin, 1)}>
    Admin</label> <button ${""}>${escape("Login")}</button></div> ${currentUser.isLoggedIn ? `<p>Welcome, ${escape(currentUser.username)}!</p>` : `${``}`}`;
});
export {
  Page as default
};
