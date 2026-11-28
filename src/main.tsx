import { createRoot } from "react-dom/client";
import "@fontsource-variable/space-grotesk";
import "./base.css";
import "./crowd.css";
import { connect } from "../sdk/dingn-sdk.js";
import { DingnProvider } from "./dingn";
import { CrowdGame } from "./crowd-game";
import { loadStore } from "./crowd-shared";

const sdk = await connect();
document.documentElement.lang = sdk.locale;
document.documentElement.dir = sdk.locale === "ar" || sdk.locale === "ur-PK" ? "rtl" : "ltr";
await loadStore(sdk.storage);
createRoot(document.getElementById("root")!).render(
  <DingnProvider sdk={sdk}>
    <CrowdGame />
  </DingnProvider>,
);
sdk.ready();
