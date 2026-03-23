import { createBrowserRouter } from "react-router";
import { Home } from "./components/Home";
import { Register } from "./components/Register";
import { Verify } from "./components/Verify";
import { Transfer } from "./components/Transfer";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "register", Component: Register },
      { path: "verify", Component: Verify },
      { path: "transfer", Component: Transfer },
    ],
  },
]);
