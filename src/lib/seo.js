export const SITE_URL = 'https://ulugbek-cv.vercel.app';

export const PAGE_META = {
  '/': {
    title: "Ulug'bek Safarboyev — Full Stack Developer",
    description:
      "Portfolio of Ulug'bek Safarboyev, a full stack developer from Urgench, Uzbekistan, building responsive, user-focused web applications.",
  },
  '/projects': {
    title: "Projects — Ulug'bek Safarboyev",
    description:
      "Selected web and Android TV projects by Ulug'bek Safarboyev, including NepuTV, a React to-do app, a currency converter, and a color palette generator.",
  },
  '/about': {
    title: "About — Ulug'bek Safarboyev",
    description:
      "Learn about Ulug'bek Safarboyev, a full stack developer from Urgench, Uzbekistan, and the technologies used to build his projects.",
  },
  '/contact': {
    title: "Contact — Ulug'bek Safarboyev",
    description:
      "Get in touch with Ulug'bek Safarboyev by email, phone, GitHub, or Instagram for freelance and development opportunities.",
  },
};

export const NOT_FOUND_META = {
  title: "Page Not Found — Ulug'bek Safarboyev",
  description: "The page you are looking for does not exist. Return to the portfolio home page.",
  noIndex: true,
};

function normalizePath(pathname) {
  if (!pathname) return '/';
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.replace(/\/+$/, '') || '/';
  }
  return pathname;
}

export function getPageMeta(pathname) {
  return PAGE_META[normalizePath(pathname)] ?? NOT_FOUND_META;
}
