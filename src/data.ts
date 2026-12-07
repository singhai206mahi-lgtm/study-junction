// Database queries equivalent to the original Django views and context processor.
import { and, asc, eq, inArray } from "drizzle-orm";
import { db } from "../db/index.js";
import {
  announcements,
  contactMessages,
  courseSubjects,
  courses,
  facilities,
  faculty,
  galleryImages,
  instituteInformation,
  studentEnquiries,
  subjects,
  testimonials,
} from "../db/schema.js";

export type Institute = typeof instituteInformation.$inferSelect;
export type Announcement = typeof announcements.$inferSelect;
export type Course = typeof courses.$inferSelect & { subjects: string[] };
export type Facility = typeof facilities.$inferSelect;
export type Faculty = typeof faculty.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type GalleryImage = typeof galleryImages.$inferSelect;

export type SiteContext = { institute: Institute | null; announcements: Announcement[] };

export async function getSiteContext(): Promise<SiteContext> {
  const [institute] = await db.select().from(instituteInformation).orderBy(asc(instituteInformation.id)).limit(1);
  const active = await db
    .select()
    .from(announcements)
    .where(eq(announcements.isActive, true))
    .orderBy(asc(announcements.id));
  return { institute: institute ?? null, announcements: active };
}

export async function getCourses(limit?: number): Promise<Course[]> {
  const base = db
    .select()
    .from(courses)
    .where(eq(courses.isActive, true))
    .orderBy(asc(courses.displayOrder), asc(courses.title));
  const rows = limit ? await base.limit(limit) : await base;
  if (rows.length === 0) return [];
  const links = await db
    .select({ courseId: courseSubjects.courseId, name: subjects.name })
    .from(courseSubjects)
    .innerJoin(subjects, eq(courseSubjects.subjectId, subjects.id))
    .where(inArray(courseSubjects.courseId, rows.map((r) => r.id)))
    .orderBy(asc(subjects.id));
  return rows.map((r) => ({
    ...r,
    subjects: links.filter((l) => l.courseId === r.id).map((l) => l.name),
  }));
}

export async function getFacilities(limit?: number): Promise<Facility[]> {
  const q = db
    .select()
    .from(facilities)
    .where(eq(facilities.isActive, true))
    .orderBy(asc(facilities.displayOrder), asc(facilities.id));
  return limit ? q.limit(limit) : q;
}

export async function getFaculty(limit?: number): Promise<Faculty[]> {
  const q = db.select().from(faculty).where(eq(faculty.isActive, true)).orderBy(asc(faculty.id));
  return limit ? q.limit(limit) : q;
}

export async function getTestimonials(limit?: number): Promise<Testimonial[]> {
  const q = db
    .select()
    .from(testimonials)
    .where(and(eq(testimonials.isPublished, true), eq(testimonials.isSample, false)))
    .orderBy(asc(testimonials.id));
  return limit ? q.limit(limit) : q;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  return db
    .select()
    .from(galleryImages)
    .where(eq(galleryImages.isPublished, true))
    .orderBy(asc(galleryImages.displayOrder), asc(galleryImages.id));
}

export async function saveAdmission(v: Record<string, string>) {
  await db.insert(studentEnquiries).values({
    studentName: v.student_name,
    parentName: v.parent_name,
    mobile: v.mobile,
    email: v.email ?? "",
    studentClass: v.student_class,
    stream: v.stream ?? "",
    interestedSubject: v.interested_subject ?? "",
    message: v.message ?? "",
  });
}

export async function saveContact(v: Record<string, string>) {
  await db.insert(contactMessages).values({
    name: v.name,
    email: v.email,
    mobile: v.mobile ?? "",
    subject: v.subject ?? "",
    message: v.message,
  });
}
