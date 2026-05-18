import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const mountId = "opus-sst-root";
const el = document.getElementById(mountId) ?? document.getElementById("root");
if (el) createRoot(el).render(<App />);
