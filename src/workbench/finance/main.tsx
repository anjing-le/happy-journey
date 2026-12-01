import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import FinanceWorkbench from "./Workbench";
import "../workbench.css";
const root = document.getElementById("workbench-root");
if (root)
  hydrateRoot(
    root,
    <StrictMode>
      <FinanceWorkbench />
    </StrictMode>,
  );
