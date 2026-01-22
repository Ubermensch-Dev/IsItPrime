import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Hero from "./Component/hero";
import Game from "./Component/game";

const Route = createBrowserRouter([
  { path: "/", element: <Hero /> },
  { path: "/game", element: <Game /> },
]);
createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <RouterProvider router={Route} />,
  // </StrictMode>,
);
