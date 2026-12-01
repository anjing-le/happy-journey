import { hydrateRoot } from "react-dom/client";
import Workbench from "./Workbench";
import "../workbench.css";
hydrateRoot(document.getElementById("workbench-root")!, <Workbench />);
