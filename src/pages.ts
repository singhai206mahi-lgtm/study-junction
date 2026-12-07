// Page templates, translated one-for-one from the original Django templates.
import { html, raw, type SafeHtml } from "./html.js";
import { admissionFields, contactFields, renderFields, type FormState } from "./forms.js";
import type { Course, Facility, Faculty, GalleryImage, SiteContext, Testimonial } from "./data.js";

export type Flash = { level: "success" | "error"; message: string };

type LayoutOptions = {
  title: string;
  content: SafeHtml;
  site: SiteContext;
  messages?: Flash[];
  isHome?: boolean;
};

const PLACEHOLDER = "/static/images/study-junction-placeholder.svg";
const stars = (rating: number) => "★".repeat(Math.max(0, Math.min(5, rating)));
const arrow = raw('<i class="fa-solid fa-arrow-right"></i>');

export function layout({ title, content, site, messages = [], isHome = false }: LayoutOptions): string {
  const { institute, announcements } = site;
  return `<!doctype html>\n${html`<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="Study Junction supports students with subject-focused teaching, structured learning and exam preparation in Indore.">
<link rel="icon" href="${PLACEHOLDER}" type="image/svg+xml">
<link rel="stylesheet" href="/static/css/style.css"><link rel="stylesheet" href="/static/css/lightbox.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
</head>
<body>
<div class="topline"><div class="container" style="display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap"><span><i class="fa-solid fa-location-dot"></i> Indore, Madhya Pradesh</span><span><a href="tel:+919893972345">+91 9893972345</a> &nbsp;|&nbsp; <a href="mailto:info@studyjunction.in">info@studyjunction.in</a></span></div></div>
<header class="navbar"><div class="navwrap">
<a class="brand" href="/"><span class="brandmark"><i class="fa-solid fa-book-open"></i></span><span>STUDY JUNCTION<small style="display:block;font:600 .65rem 'DM Sans';color:#8791a1;letter-spacing:.13em">LEARN · GROW · SUCCEED</small></span></a>
<button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
<nav class="navlinks">
<a href="/" class="${isHome ? "active" : ""}">Home</a>
<a href="/about/">About</a><a href="/courses/">Courses</a><a href="/facilities/">Facilities</a><a href="/gallery/">Gallery</a><a href="/testimonials/">Testimonials</a><a href="/contact/">Contact</a>
<a class="btn btn-primary" href="/admission/">Apply Now ${arrow}</a>
</nav></div></header>
${announcements.length ? html`<div class="announcement"><i class="fa-solid fa-bullhorn"></i> ${announcements.map((a, i) => html`<strong>${a.title}</strong>${a.message ? html` — ${a.message}` : ""}${i < announcements.length - 1 ? raw(" &nbsp; • &nbsp; ") : ""}`)}</div>` : ""}
${messages.length ? html`<div class="container" style="padding-top:12px">${messages.map((m) => html`<div class="alert ${m.level === "error" ? "error" : ""}">${m.message}</div>`)}</div>` : ""}
${content}
<footer class="footer"><div class="container"><div class="footer-grid">
<div><a class="brand" href="/" style="color:white"><span class="brandmark"><i class="fa-solid fa-book-open"></i></span>STUDY JUNCTION</a><p>Building strong foundations for bright futures through subject-focused teaching, structured learning and student support.</p></div>
<div><h4>Explore</h4><a href="/about/">About Us</a><a href="/courses/">Courses</a><a href="/facilities/">Special Facilities</a><a href="/gallery/">Gallery</a></div>
<div><h4>Get in touch</h4><a href="tel:+919893972345">+91 9893972345</a><a href="tel:+917509002026">+91 7509002026</a><a href="mailto:info@studyjunction.in">info@studyjunction.in</a><p class="small-note" style="color:#c2ccda">${institute?.officeHours || "Please contact us to confirm office hours."}</p></div>
<div><h4>Visit Study Junction</h4><p>${institute?.address || "245, USHA Nagar Extension, Indore, Madhya Pradesh, India."}</p><a href="/contact/">View contact details →</a><a href="/admission/" class="btn btn-primary" style="display:inline-flex;margin-top:10px">Admission Enquiry</a></div>
</div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Study Junction. All rights reserved.</span><span>Designed for learning and growth.</span></div></div></footer>
<a class="floating-wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" href="https://wa.me/${institute?.whatsappNumber || "919893972345"}"><i class="fa-brands fa-whatsapp"></i></a>
<button class="backtop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>
<script src="/static/js/main.js"></script>
</body></html>`}`;
}

const pageHero = (eyebrow: string, title: string, text: string) =>
  html`<section class="page-hero"><div class="container"><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${text}</p></div></section>`;

const chips = (names: string[]) => names.map((n) => html`<span class="chip">${n}</span>`);

const testimonialCard = (item: Testimonial, tag: "div" | "article", marginTop: number) =>
  html`${raw(`<${tag} class="card testimonial${tag === "article" ? " reveal" : ""}">`)}<div class="stars">${stars(item.rating)}</div><p>“${item.quote}”</p><h3 style="margin-top:${marginTop}px">${item.name}</h3><span class="small-note">${item.role}</span>${raw(`</${tag}>`)}`;

export function homePage(d: { courses: Course[]; testimonials: Testimonial[] }) {
  return html`
<section class="hero"><div class="container hero-grid"><div><span class="eyebrow"><i class="fa-solid fa-sparkles"></i> A place to learn and grow</span><h1>Building Strong Foundations for Bright Futures.</h1><p>At Study Junction, we believe every student deserves clear concepts, dedicated subject guidance and a supportive learning environment.</p><div class="hero-actions"><a class="btn btn-primary" href="/admission/">Apply Now ${arrow}</a><a class="btn btn-outline" href="/courses/">Explore Courses</a></div></div><div class="hero-panel"><img src="${PLACEHOLDER}" alt="Study Junction educational illustration"><div class="mini-label"><i class="fa-solid fa-graduation-cap"></i> Learn with clarity. Prepare with confidence.</div></div></div></section>
<section class="section"><div class="container"><div class="section-head reveal"><span class="eyebrow">Why Study Junction</span><h2>Learning that puts students first</h2><p>A focused approach to academic learning, personal attention and steady preparation.</p></div><div class="grid-3">
<div class="card reveal"><div class="iconbox"><i class="fa-solid fa-user-graduate"></i></div><h3>Dedicated Subject Experts</h3><p>Subject-focused guidance to help students understand concepts with confidence.</p></div>
<div class="card reveal"><div class="iconbox"><i class="fa-solid fa-calendar-check"></i></div><h3>Planned Learning</h3><p>Monthly academic schedules and planned tests help students stay organized.</p></div>
<div class="card reveal"><div class="iconbox"><i class="fa-solid fa-people-group"></i></div><h3>Parent Partnership</h3><p>Regular parent–teacher meetings support transparent communication and progress reviews.</p></div>
</div></div></section>
<section class="section" style="background:#fff"><div class="container"><div class="section-head reveal"><span class="eyebrow">Our courses</span><h2>Choose your learning path</h2><p>Explore the school-level courses offered at Study Junction.</p></div><div class="grid-3">${
    d.courses.length
      ? d.courses.map((c) => html`<article class="card course-card reveal"><span class="eyebrow">${c.level}</span><h3>${c.title}</h3><p>${c.description}</p><div class="subjects">${chips(c.subjects)}</div><div class="card-bottom"><a class="btn btn-dark" href="/admission/">Enquire now ${arrow}</a></div></article>`)
      : html`<div class="empty-state">Course information is being updated. Please contact the institute for details.</div>`
  }</div><div style="text-align:center;margin-top:30px"><a class="btn btn-primary" href="/courses/">View all courses</a></div></div></section>
<section class="section"><div class="container split"><div class="visual-frame reveal"><img src="${PLACEHOLDER}" alt="Study Junction illustration"></div><div class="reveal"><span class="eyebrow">Beyond the classroom</span><h2>More than just lessons</h2><p class="muted">We combine academic planning with student engagement, parent communication and opportunities to explore interests beyond the classroom.</p><ul><li>Monthly academic schedule and planned tests</li><li>Regular PTMs every two months</li><li>Exam-oriented revision and practice</li><li>One activity or enrichment opportunity every month</li></ul><a class="btn btn-primary" href="/facilities/">Explore our facilities</a></div></div></section>
${d.testimonials.length ? html`<section class="section" style="background:#fff"><div class="container"><div class="section-head"><span class="eyebrow">Experiences</span><h2>What our community says</h2><p>Published, verified feedback shared with the institute.</p></div><div class="grid-3">${d.testimonials.map((t) => testimonialCard(t, "div", 18))}</div><div style="text-align:center;margin-top:25px"><a href="/testimonials/" class="btn btn-dark">More feedback</a></div></div></section>` : ""}
<section class="section"><div class="container"><div class="cta reveal"><div><h2>Ready to take the next step?</h2><p>Talk to our team about courses, subjects and admissions.</p></div><a class="btn btn-dark" href="/admission/">Send an enquiry ${arrow}</a></div></div></section>
`;
}

export function aboutPage(people: Faculty[]) {
  return html`${pageHero("Who we are", "About Study Junction", "A student-focused learning environment built around strong concepts, dedicated subject support and meaningful communication.")}
<section class="section"><div class="container split"><div><span class="eyebrow">Our approach</span><h2>Every learner deserves a strong foundation</h2><p class="muted">Study Junction is an educational coaching institute in Indore. Our approach emphasizes subject-specific teaching, planned academic coverage, regular assessments and a supportive partnership with parents.</p><p class="muted">The institute's history, founding year and detailed faculty profiles can be added and maintained by the administrator as verified information becomes available.</p></div><div class="card"><div class="iconbox"><i class="fa-solid fa-lightbulb"></i></div><h3>Our vision</h3><p>To support learners in building knowledge, confidence and a positive approach to education.</p><hr style="border:0;border-top:1px solid #eee;margin:22px 0"><div class="iconbox"><i class="fa-solid fa-compass"></i></div><h3>Our mission</h3><p>To provide structured, concept-based learning with individual subject guidance and consistent communication.</p></div></div></section>
<section class="section" style="background:#fff"><div class="container"><div class="section-head"><span class="eyebrow">Teaching methodology</span><h2>Clarity, practice and progress</h2></div><div class="grid-3"><div class="card"><div class="iconbox"><i class="fa-solid fa-book-open"></i></div><h3>Concept-based education</h3><p>Focus on understanding the subject matter, not just memorizing answers.</p></div><div class="card"><div class="iconbox"><i class="fa-solid fa-list-check"></i></div><h3>Planned academic work</h3><p>Monthly schedules and pre-planned tests provide a clear learning roadmap.</p></div><div class="card"><div class="iconbox"><i class="fa-solid fa-comments"></i></div><h3>Student development</h3><p>PTMs, counselling and enrichment activities help students stay supported.</p></div></div></div></section>
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Our faculty</span><h2>Meet the teaching team</h2><p>Faculty profiles are maintained by the institute.</p></div><div class="grid-3">${
    people.length
      ? people.map((p) => html`<div class="card">${p.photoUrl ? html`<img src="${p.photoUrl}" alt="${p.name}" style="width:100%;height:180px;object-fit:cover;border-radius:15px;margin-bottom:15px">` : html`<div class="iconbox"><i class="fa-solid fa-chalkboard-user"></i></div>`}<h3>${p.name}</h3><p>${p.subject} ${p.qualification ? html`· ${p.qualification}` : ""}</p><p style="margin-top:10px">${p.bio}</p></div>`)
      : html`<div class="empty-state">Faculty profiles will appear here once added by the institute.</div>`
  }</div></div></section>`;
}

export function coursesPage(list: Course[]) {
  return html`${pageHero("Find your course", "Courses designed for steady progress", "Explore class-wise learning options and enquire about subjects, schedules and admissions.")}
<section class="section"><div class="container"><div class="grid-3">${
    list.length
      ? list.map((c) => html`<article class="card course-card reveal"><span class="eyebrow">${c.level}</span><h3>${c.title}</h3><p>${c.description}</p><h4 style="font-size:.9rem;margin:20px 0 8px">Subjects covered</h4><div class="subjects">${c.subjects.length ? chips(c.subjects) : html`<span class="small-note">Subjects to be updated.</span>`}</div><p class="small-note"><strong>Faculty:</strong> ${c.facultyNote || "Contact the institute for current faculty details."}</p><div class="card-bottom"><p style="white-space:pre-line">${c.benefits}</p><a class="btn btn-primary" href="/admission/?course=${encodeURIComponent(c.title)}">Enquire / Apply ${arrow}</a></div></article>`)
      : html`<div class="empty-state">Course details are being updated. Please contact Study Junction.</div>`
  }</div></div></section>`;
}

export function facilitiesPage(list: Facility[]) {
  return html`${pageHero("The Study Junction difference", "Special facilities for a complete learning experience", "Academic structure, parent partnership, exam preparation and activities beyond the classroom.")}
<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">Five key facilities</span><h2>Designed around student needs</h2><p>These five facilities reflect the institute's stated learning and student-support approach.</p></div><div class="grid-2">${
    list.length
      ? list.map((f, i) => html`<article class="card facility-card reveal"><span class="facility-number">0${i + 1}</span><div class="iconbox"><i class="fa-solid ${f.icon}"></i></div><h3>${f.title}</h3><p>${f.description}</p></article>`)
      : html`<div class="empty-state">Facility details are being updated by the institute.</div>`
  }</div></div></section>`;
}

export function galleryPage(images: GalleryImage[]) {
  return html`${pageHero("Moments at Study Junction", "Our Gallery", "Classroom learning, faculty, student activities and institute events.")}
<section class="section"><div class="container"><div class="gallery-grid">${
    images.length
      ? images.map((g) => html`<div class="gallery-item reveal"><img data-lightbox src="${g.imageUrl}" alt="${g.title}"><div class="gallery-caption">${g.title}${g.caption ? html`<small style="display:block;font-weight:500">${g.caption}</small>` : ""}</div></div>`)
      : html`<div class="empty-state" style="grid-column:1/-1"><i class="fa-regular fa-images" style="font-size:2rem"></i><h3>Gallery coming soon</h3><p>Institute photographs will appear here once they are added.</p><img src="${PLACEHOLDER}" alt="Study Junction placeholder" style="max-width:500px;width:100%;border-radius:15px"></div>`
  }</div></div></section>`;
}

export function testimonialsPage(list: Testimonial[]) {
  return html`${pageHero("Community voices", "Testimonials", "Feedback shared by students and parents.")}
<section class="section"><div class="container"><div class="grid-3">${
    list.length
      ? list.map((t) => testimonialCard(t, "article", 20))
      : html`<div class="empty-state" style="grid-column:1/-1"><i class="fa-regular fa-message" style="font-size:2rem"></i><h3>Verified feedback will appear here</h3><p>Only testimonials marked as verified and published by an administrator are displayed. Sample reviews are not presented as genuine feedback.</p></div>`
  }</div></div></section>`;
}

export function admissionPage(form: FormState) {
  return html`${pageHero("Take the next step", "Admission enquiry", "Share a few details and the Study Junction team can follow up with you.")}
<section class="section"><div class="container split"><div><span class="eyebrow">Let's connect</span><h2>Tell us what you are looking for</h2><p class="muted">Submit the form to register your interest in a course. Your enquiry is saved securely in the institute's website database and can be reviewed by an administrator.</p><p><strong>Call:</strong> <a href="tel:+919893972345">+91 9893972345</a></p><p><strong>Email:</strong> <a href="mailto:info@studyjunction.in">info@studyjunction.in</a></p></div><div class="form-card" id="admission-form"><h2 style="font-size:1.5rem">Student details</h2><form method="post" action="/admission/#admission-form" novalidate><div class="form-grid">${renderFields(admissionFields, form)}</div><p class="small-note">Required fields are marked with *. Your information is used to respond to this enquiry.</p><button class="btn btn-primary" type="submit">Submit enquiry ${arrow}</button></form></div></div></section>`;
}

export function contactPage(form: FormState, site: SiteContext) {
  const i = site.institute;
  return html`${pageHero("We are here to help", "Contact Study Junction", "Reach out for course information, admission enquiries or general questions.")}
<section class="section"><div class="container split"><div><span class="eyebrow">Visit or call us</span><h2>Let's start a conversation</h2><div class="contact-list" style="margin-top:25px">
<div class="contact-line"><div class="iconbox"><i class="fa-solid fa-location-dot"></i></div><div><strong>Address</strong><p class="muted">${i?.address || "245, USHA Nagar Extension, In front of Ranjit Hanuman Mandir, Above Trapti Bakery, Indore, Madhya Pradesh, India."}</p></div></div>
<div class="contact-line"><div class="iconbox"><i class="fa-solid fa-phone"></i></div><div><strong>Phone</strong><p><a href="tel:+919893972345">+91 9893972345</a><br><a href="tel:+917509002026">+91 7509002026</a></p></div></div>
<div class="contact-line"><div class="iconbox"><i class="fa-solid fa-envelope"></i></div><div><strong>Email</strong><p><a href="mailto:info@studyjunction.in">info@studyjunction.in</a></p></div></div>
<div class="contact-line"><div class="iconbox"><i class="fa-regular fa-clock"></i></div><div><strong>Office hours</strong><p class="muted">${i?.officeHours || "Please contact the institute to confirm current office hours."}</p></div></div></div><a class="btn btn-primary" style="margin-top:25px" target="_blank" rel="noopener" href="https://wa.me/${i?.whatsappNumber || "919893972345"}">Chat on WhatsApp</a></div>
<div class="form-card" id="contact-form"><h2 style="font-size:1.5rem">Send us a message</h2><form method="post" action="/contact/#contact-form" novalidate><div class="form-grid">${renderFields(contactFields, form)}</div><button class="btn btn-primary" style="margin-top:18px" type="submit">Send message <i class="fa-solid fa-paper-plane"></i></button></form></div></div></section>
<section class="section" style="padding-top:0"><div class="container"><h2>Find us in Indore</h2><iframe class="map-frame" title="Map showing Study Junction address" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=245%20USHA%20Nagar%20Extension%20Indore%20Madhya%20Pradesh&output=embed"></iframe><p class="small-note">Map search is based on the address supplied for the institute. Please confirm the pin before visiting.</p></div></section>`;
}

export function notFoundPage() {
  return html`${pageHero("Page not found", "We couldn't find that page", "The page you were looking for may have moved.")}<section class="section"><div class="container" style="text-align:center"><a class="btn btn-primary" href="/">Back to home</a></div></section>`;
}
