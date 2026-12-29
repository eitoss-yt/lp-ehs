import type { MetadataRoute } from "next";
import { SITE_URL, IS_PUBLIC } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  // 正式公開前（SITE_PUBLIC が 1 でない）は、すべてのクローラーを拒否する
  if (!IS_PUBLIC) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
