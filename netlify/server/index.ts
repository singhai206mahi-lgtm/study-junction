// Study Junction web server: renders the site's pages and handles the admission
// and contact forms. Replaces the original Django views and URL configuration.
import type { Config } from "@netlify/server";
import type { SafeHtml } from "../../src/html.js";
import * as data from "../../src/data.js";
import { emptyForm, isValid, validateAdmission, validateContact } from "../../src/forms.js";
import * as pages from "../../src/pages.js";

const FLASH_COOKIE = "sj_flash";

type Page = { title: string; content: SafeHtml; status?: number; messages?: pages.Flash[] };
type Route = (req: Request, site: data.SiteContext) => Promise<Page | Response>;

const ROUTES: Record<string, Route> = {
  "/": async () => {
    const [courses, testimonials] = await Promise.all([data.getCourses(3), data.getTestimonials(3)]);
    return { title: "Study Junction | Building Bright Futures", content: pages.homePage({ courses, testimonials }) };
  },
  "/about/": async () => ({ title: "About Study Junction", content: pages.aboutPage(await data.getFaculty()) }),
  "/courses/": async () => ({ title: "Courses | Study Junction", content: pages.coursesPage(await data.getCourses()) }),
  "/facilities/": async () => ({
    title: "Special Facilities | Study Junction",
    content: pages.facilitiesPage(await data.getFacilities()),
  }),
  "/gallery/": async () => ({ title: "Gallery | Study Junction", content: pages.galleryPage(await data.getGalleryImages()) }),
  "/testimonials/": async () => ({
    title: "Testimonials | Study Junction",
    content: pages.testimonialsPage(await data.getTestimonials()),
  }),
  "/admission/": async (req) => {
    let form = emptyForm();
    if (req.method === "POST") {
      form = validateAdmission(await req.formData());
      if (isValid(form)) {
        await data.saveAdmission(form.values);
        return redirectWithFlash(req, "/admission/#admission-form", {
          level: "success",
          message: "Thank you! Your admission enquiry has been received. Our team will contact you.",
        });
      }
    }
    return {
      title: "Admission Enquiry | Study Junction",
      content: pages.admissionPage(form),
      messages: isValid(form) ? [] : [{ level: "error", message: "Please review the highlighted fields and try again." }],
    };
  },
  "/contact/": async (req, site) => {
    let form = emptyForm();
    if (req.method === "POST") {
      form = validateContact(await req.formData());
      if (isValid(form)) {
        await data.saveContact(form.values);
        return redirectWithFlash(req, "/contact/#contact-form", {
          level: "success",
          message: "Your message has been sent successfully.",
        });
      }
    }
    return {
      title: "Contact Study Junction",
      content: pages.contactPage(form, site),
      messages: isValid(form) ? [] : [{ level: "error", message: "Please review the highlighted fields and try again." }],
    };
  },
};

const FORM_ROUTES = new Set(["/admission/", "/contact/"]);

function cookieAttrs(req: Request) {
  const secure = new URL(req.url).protocol === "https:" ? "; Secure" : "";
  return `Path=/; HttpOnly; SameSite=Lax${secure}`;
}

function redirectWithFlash(req: Request, location: string, flash: pages.Flash): Response {
  const value = encodeURIComponent(JSON.stringify(flash));
  return new Response(null, {
    status: 303,
    headers: { Location: location, "Set-Cookie": `${FLASH_COOKIE}=${value}; Max-Age=120; ${cookieAttrs(req)}` },
  });
}

function readFlash(req: Request): pages.Flash | null {
  const cookie = req.headers.get("cookie") ?? "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${FLASH_COOKIE}=([^;]+)`));
  if (!match) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(match[1]));
    if ((parsed.level === "success" || parsed.level === "error") && typeof parsed.message === "string") {
      return { level: parsed.level, message: parsed.message };
    }
  } catch {
    // Ignore malformed cookies.
  }
  return null;
}

function htmlResponse(body: string, status = 200, extraHeaders: Record<string, string> = {}) {
  return new Response(body, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", ...extraHeaders },
  });
}

export default async (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  const path = url.pathname;

  // Match Django's APPEND_SLASH behaviour: /about -> /about/
  if (!path.endsWith("/") && Object.hasOwn(ROUTES, `${path}/`) && (req.method === "GET" || req.method === "HEAD")) {
    return new Response(null, { status: 301, headers: { Location: `${path}/${url.search}` } });
  }

  const route = Object.hasOwn(ROUTES, path) ? ROUTES[path] : undefined;
  const allowed = route && (req.method === "GET" || req.method === "HEAD" || (req.method === "POST" && FORM_ROUTES.has(path)));

  try {
    const site = await data.getSiteContext();

    if (!route) {
      return htmlResponse(
        pages.layout({ title: "Page not found | Study Junction", content: pages.notFoundPage(), site }),
        404,
      );
    }
    if (!allowed) {
      return new Response("Method not allowed", { status: 405, headers: { Allow: FORM_ROUTES.has(path) ? "GET, HEAD, POST" : "GET, HEAD" } });
    }

    const result = await route(req, site);
    if (result instanceof Response) return result;

    const flash = req.method === "GET" ? readFlash(req) : null;
    const messages = [...(flash ? [flash] : []), ...(result.messages ?? [])];
    const headers: Record<string, string> = flash ? { "Set-Cookie": `${FLASH_COOKIE}=; Max-Age=0; ${cookieAttrs(req)}` } : {};
    return htmlResponse(
      pages.layout({ title: result.title, content: result.content, site, messages, isHome: path === "/" }),
      result.status ?? 200,
      headers,
    );
  } catch (error) {
    console.error("Request failed", path, error);
    return htmlResponse(
      "<!doctype html><title>Study Junction</title><h1>Something went wrong</h1><p>Please try again in a moment.</p>",
      500,
    );
  }
};

export const config: Config = {
  path: "/*",
  excludedPath: ["/static/*"],
};
