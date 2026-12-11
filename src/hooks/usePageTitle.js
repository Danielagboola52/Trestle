import { useEffect } from "react";
import siteConfig from "../config/siteConfig";

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${siteConfig.brandName}`
      : `${siteConfig.brandName} | Practical Support for Small African Businesses`;

    const meta = document.querySelector('meta[name="description"]');
    if (meta)
      meta.setAttribute("content", description || siteConfig.description);
  }, [title, description]);
}
