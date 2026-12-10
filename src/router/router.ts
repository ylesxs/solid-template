import { createRouter } from "@solidjs/router";
import { lazy } from "solid-js";

export const Router = createRouter({
  routes: [
    { path: "/", component: lazy(() => import("../pages/HomePage")) },
    { path: "/about", component: lazy(() => import("../pages/AboutPage")) },
    { path: "*path", component: lazy(() => import("../pages/NotFoundPage")) },
  ],
});

export const { paths } = Router;
