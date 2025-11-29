import { createRoot } from "react-dom/client";
import "./index.css";

import "../node_modules/bootstrap/dist/css/bootstrap.css";
import Products from "./components/Products";

createRoot(document.getElementById("root")).render(<Products />);
