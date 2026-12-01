import { hydrateRoot } from "react-dom/client";
import FitnessWorkbench from "./Workbench";
import "../workbench.css";
hydrateRoot(document.getElementById("workbench-root")!, <FitnessWorkbench />);
