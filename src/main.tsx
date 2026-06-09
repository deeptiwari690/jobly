import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { RouterProvider } from "react-router";
import { SkeletonTheme } from "react-loading-skeleton";
import { AuthProvider } from "@/contexts/AuthProvider";
import { router } from "@/router";
import "@/global-styles/tokens.css";
import "@/global-styles/base.css";
import "@/global-styles/utils.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <SkeletonTheme
        baseColor="var(--clr-surface-object)"
        highlightColor="color-mix(in hsl, var(--clr-surface-object), white 8%)"
      >
        <RouterProvider router={router} />
      </SkeletonTheme>
    </AuthProvider>
  </StrictMode>,
);
