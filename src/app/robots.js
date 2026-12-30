const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/patient", "/payment", "/api", "/cart", "/checkout"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}