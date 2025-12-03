import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import NavBar from "./components/NavBar";
import StarsAnimation from "./components/StarsAnimation";
import SmoothScroll from "./components/SmoothScroll";


createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <SmoothScroll>
            <StarsAnimation navbar={<NavBar />}>
                <App />
            </StarsAnimation>
        </SmoothScroll>
    </BrowserRouter>
);
