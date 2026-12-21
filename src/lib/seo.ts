const pagesBuild = process.env.GITHUB_PAGES === "true";

export const siteOrigin = pagesBuild
  ? "https://vipulgary.github.io"
  : "https://vipuldadhich.com";
export const basePath = pagesBuild ? "/vipuldadhich" : "";
export const siteUrl = `${siteOrigin}${basePath}`;

export function sitePath(path = "/") {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path = "/") {
  return `${siteOrigin}${sitePath(path)}`;
}

export const shareImage = {
  url: sitePath("/opengraph-image.png"),
  width: 1200,
  height: 630,
  alt: "Vipul Dadhich — Serial Entrepreneur, Entire C-Suite: CEO, CTO, CIO · Dubai",
};
