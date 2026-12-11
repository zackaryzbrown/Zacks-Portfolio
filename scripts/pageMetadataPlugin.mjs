import {
  getRouteMetadata,
  PUBLIC_PAGE_PATHS,
  replaceMetadata,
  SITE_ORIGIN,
} from "../src/Utils/pageMetadata.mjs";

// Emit route HTML so link preview crawlers receive metadata without running React.
export const pageMetadataPlugin = (projects) => ({
  name: "portfolio-page-metadata",
  transformIndexHtml: {
    order: "post",
    handler: (html, context) =>
      replaceMetadata(
        html,
        getRouteMetadata(
          context.path === "/index.html" ? "/" : context.path,
          projects,
        ),
      ),
  },
  generateBundle: {
    order: "post",
    handler(_options, bundle) {
      const template = bundle["index.html"]?.source;
      if (typeof template !== "string") {
        throw new Error("Portfolio metadata requires the generated index.html");
      }
      const paths = [
        ...PUBLIC_PAGE_PATHS,
        ...projects.map(({ id }) => `/project/${id}`),
      ];
      for (const path of [...paths.filter((path) => path !== "/"), "/404"]) {
        this.emitFile({
          type: "asset",
          fileName: `${path.slice(1)}/index.html`,
          source: replaceMetadata(template, getRouteMetadata(path, projects)),
        });
      }
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${SITE_ORIGIN}${path === "/" ? "/" : `${path}/`}</loc></url>`).join("")}</urlset>\n`,
      });
    },
  },
});
