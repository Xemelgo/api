import type { Config } from "@docusaurus/types";
import { themes as prismThemes } from "prism-react-renderer";

const config: Config = {
  title: "Xemelgo API Docs",
  tagline: "Your API Reference",
  favicon: "img/Xemelgo-Logomark.webp",

  // Served at docs.xemelgo.com/api/. This repo's Pages site has no custom domain of
  // its own: the Help Center repo (Xemelgo/xemelgo.github.io) is the org's Pages site
  // with docs.xemelgo.com, and GitHub serves every project site in the org that has no
  // custom domain under that domain at /<repo>. Old xemelgo.github.io/api/ links
  // redirect here. Do not set a custom domain on this repo, or that stops working.
  url: "https://docs.xemelgo.com",
  baseUrl: "/api/",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.ts"),
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],

  themeConfig: {
    // Link-preview image (og:image / twitter:image) for every page, so a shared link
    // in Slack, Teams or email shows the API Docs card instead of an empty box.
    // 1200x630, with the mark and title inside the central 630x630 because Slack
    // center-crops it to a square. Matches the knowledge-base Help Center card.
    image: "img/social-card.png",

    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },

    navbar: {
      title: "Xemelgo API Docs",
      logo: {
        alt: "Xemelgo Logo",
        src: "img/Xemelgo-Logomark.webp",
      },
      // No top tabs: the left sidebar is the single source of navigation. Adding tabs
      // here would duplicate sidebar sections and risk drifting out of sync.
      items: [],
    },

    footer: {
      style: "dark",
      links: [
        {
          title: "Resources",
          items: [
            // Absolute URL: the Help Center is a separate Docusaurus site on the same
            // domain, so a relative "/" would resolve inside this site's baseUrl.
            { label: "Help Center", href: "https://docs.xemelgo.com/" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Xemelgo, Inc.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },

  organizationName: "Xemelgo",
  projectName: "api",
  trailingSlash: false, // Required for GitHub Pages
};

export default config;
