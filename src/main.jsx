import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles.css";
import App from "./App.jsx";

const root = document.getElementById("root");
const state = document.getElementById("snapshot");
const app = <App path={location.pathname} snapshot={state ? JSON.parse(state.textContent) : {}} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
