export const SITE_ORIGIN = "https://zackarybrown.net";
export const DEFAULT_SHARE_IMAGE = `${SITE_ORIGIN}/social-preview.png`;

const pages = {
  "/": {
    title: "Zackary Brown | Frontend Engineer",
    description:
      "Denver-based frontend engineer building responsive React and TypeScript interfaces. Explore selected projects, experience, and ways to get in touch.",
  },
  "/about": {
    title: "About | Zackary Brown",
    description:
      "Meet Zackary Brown, a Denver-based frontend engineer. Learn about his frontend experience, technical toolkit, and approach to building interfaces.",
  },
  "/project": {
    title: "Projects | Zackary Brown",
    description:
      "Explore Zackary Brown's frontend projects, including training platforms, commerce interfaces, finance dashboards, and interactive builds.",
  },
  "/resume": {
    title: "Resume | Zackary Brown",
    description:
      "Review Zackary Brown's frontend development experience, React and TypeScript skills, education, and selected project work.",
  },
  "/contact": {
    title: "Contact | Zackary Brown",
    description:
      "Contact Zackary Brown about frontend engineering opportunities, projects, or collaboration. Based in Denver, Colorado.",
  },
};

export const getRouteMetadata = (pathname, projects = []) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  const projectId = path.match(/^\/project\/(\d+)$/)?.[1];
  const project = projectId
    ? projects.find((item) => item.id === Number(projectId))
    : undefined;
  const page = project
    ? {
        title: `${project.title} | Zackary Brown`,
        description: project.description,
        image: project.mainImage.replace(
          /\/upload\/(?:[^/]+\/)*?(v\d+\/)/,
          "/upload/f_jpg,q_auto,w_1200,h_630,c_pad,b_rgb:171716/$1",
        ),
        imageAlt: `${project.title} interface preview`,
      }
    : pages[path];

  return {
    title: page?.title || "Page not found | Zackary Brown",
    description: (
      page?.description ||
      "This portfolio page could not be found. Explore Zackary Brown's frontend projects or get in touch."
    )
      .replace(/\s+/g, " ")
      .trim(),
    url: `${SITE_ORIGIN}${page ? (project ? `/project/${project.id}/` : path === "/" ? "/" : `${path}/`) : "/404/"}`,
    image: page?.image || DEFAULT_SHARE_IMAGE,
    imageAlt:
      page?.imageAlt || "Zackary Brown — Frontend Engineer in Denver, Colorado",
    noIndex: !page,
  };
};

const escapeAttribute = (text) =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const renderMetadata = (metadata) => {
  const value = (key) => escapeAttribute(metadata[key]);
  return `<!-- page-metadata:start -->
  <title>${value("title")}</title>
  <meta name="description" content="${value("description")}" />
  <meta name="robots" content="${metadata.noIndex ? "noindex, follow" : "index, follow"}" />
  <link rel="canonical" href="${value("url")}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Zackary Brown" />
  <meta property="og:title" content="${value("title")}" />
  <meta property="og:description" content="${value("description")}" />
  <meta property="og:url" content="${value("url")}" />
  <meta property="og:image" content="${value("image")}" />
  <meta property="og:image:alt" content="${value("imageAlt")}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${value("title")}" />
  <meta name="twitter:description" content="${value("description")}" />
  <meta name="twitter:image" content="${value("image")}" />
  <meta name="twitter:image:alt" content="${value("imageAlt")}" />
  <!-- page-metadata:end -->`;
};

export const replaceMetadata = (html, metadata) =>
  html.replace(
    /<!-- page-metadata:start -->[\s\S]*?<!-- page-metadata:end -->/,
    renderMetadata(metadata),
  );

export const PUBLIC_PAGE_PATHS = Object.keys(pages);
