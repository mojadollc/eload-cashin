import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/admin-access/", "/dashboard/", "/wallet/", "/eload/", "/cashout/", "/transfer/", "/profile/", "/transactions/", "/notifications/", "/set-mpin/", "/forgot-mpin/", "/forgot-password/", "/security/"],
      },
    ],
    sitemap: "https://cashin-tap.com/sitemap.xml",
  };
}
