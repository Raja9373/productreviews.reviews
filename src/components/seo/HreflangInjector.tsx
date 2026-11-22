import React, { useEffect } from "react";

interface HreflangInjectorProps {
  currentMarket: string;
  routePath?: string;
}

export const HreflangInjector: React.FC<HreflangInjectorProps> = ({ currentMarket, routePath }) => {
  useEffect(() => {
    if (typeof document === "undefined") return;

    // Clean any previously injected hreflang tags
    document.querySelectorAll("link[data-hreflang-managed]").forEach((el) => el.remove());

    const rawPath = (routePath || window.location.pathname).replace(/\/+$/, "") || "/";
    const canonicalHref = `https://productreviews.review${rawPath}`;

    ["en", "x-default"].forEach((lang) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = lang;
      link.href = canonicalHref;
      link.setAttribute("data-hreflang-managed", "true");
      document.head.appendChild(link);
    });
  }, [currentMarket, routePath]);

  return null;
};
