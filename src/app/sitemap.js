const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export default function sitemap() {
  const routes = [
    "", "/about", "/appointment", "/career", "/contact", "/doctors",
    "/free-camp?when=all", "/news", "/offers", "/packages", "/privacy-policy",
    "/terms", "/tests", "/vaccines",
  ];

  return routes.map((route) => ({ url: `${baseUrl}${route}` }));
}