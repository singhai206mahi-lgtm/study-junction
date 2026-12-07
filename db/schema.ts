import {
  pgTable,
  serial,
  text,
  varchar,
  boolean,
  integer,
  smallint,
  date,
  timestamp,
  primaryKey,
} from "drizzle-orm/pg-core";

// Tables mirror the original Django models in core/models.py.

export const subjects = pgTable("subjects", {
  id: serial().primaryKey(),
  name: varchar({ length: 100 }).notNull().unique(),
});

export const faculty = pgTable("faculty", {
  id: serial().primaryKey(),
  name: varchar({ length: 120 }).notNull(),
  qualification: varchar({ length: 160 }).notNull().default(""),
  subject: varchar({ length: 100 }).notNull().default(""),
  bio: text().notNull().default(""),
  photoUrl: text("photo_url"),
  isActive: boolean("is_active").notNull().default(true),
});

export const courses = pgTable("courses", {
  id: serial().primaryKey(),
  title: varchar({ length: 160 }).notNull(),
  level: varchar({ length: 60 }).notNull().default(""),
  description: text().notNull().default(""),
  facultyNote: varchar("faculty_note", { length: 200 }).notNull().default(""),
  benefits: text().notNull().default(""),
  isActive: boolean("is_active").notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
});

export const courseSubjects = pgTable(
  "course_subjects",
  {
    courseId: integer("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    subjectId: integer("subject_id")
      .notNull()
      .references(() => subjects.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.courseId, t.subjectId] })],
);

export const studentEnquiries = pgTable("student_enquiries", {
  id: serial().primaryKey(),
  studentName: varchar("student_name", { length: 120 }).notNull(),
  parentName: varchar("parent_name", { length: 120 }).notNull(),
  mobile: varchar({ length: 15 }).notNull(),
  email: varchar({ length: 254 }).notNull().default(""),
  studentClass: varchar("student_class", { length: 40 }).notNull(),
  stream: varchar({ length: 40 }).notNull().default(""),
  interestedSubject: varchar("interested_subject", { length: 120 }).notNull().default(""),
  message: text().notNull().default(""),
  status: varchar({ length: 20 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial().primaryKey(),
  name: varchar({ length: 120 }).notNull(),
  email: varchar({ length: 254 }).notNull(),
  mobile: varchar({ length: 15 }).notNull().default(""),
  subject: varchar({ length: 160 }).notNull().default(""),
  message: text().notNull(),
  isResolved: boolean("is_resolved").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial().primaryKey(),
  name: varchar({ length: 120 }).notNull(),
  role: varchar({ length: 80 }).notNull().default("Student"),
  quote: text().notNull(),
  rating: smallint().notNull().default(5),
  isSample: boolean("is_sample").notNull().default(true),
  isPublished: boolean("is_published").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const galleryImages = pgTable("gallery_images", {
  id: serial().primaryKey(),
  title: varchar({ length: 120 }).notNull(),
  category: varchar({ length: 30 }).notNull().default("campus"),
  imageUrl: text("image_url").notNull(),
  caption: varchar({ length: 220 }).notNull().default(""),
  isPublished: boolean("is_published").notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
});

export const facilities = pgTable("facilities", {
  id: serial().primaryKey(),
  title: varchar({ length: 160 }).notNull(),
  description: text().notNull(),
  icon: varchar({ length: 50 }).notNull().default("fa-star"),
  displayOrder: integer("display_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

export const announcements = pgTable("announcements", {
  id: serial().primaryKey(),
  title: varchar({ length: 160 }).notNull(),
  message: text().notNull().default(""),
  isActive: boolean("is_active").notNull().default(true),
  startDate: date("start_date"),
  endDate: date("end_date"),
});

export const instituteInformation = pgTable("institute_information", {
  id: serial().primaryKey(),
  name: varchar({ length: 120 }).notNull().default("Study Junction"),
  address: text()
    .notNull()
    .default(
      "245, USHA Nagar Extension, In front of Ranjit Hanuman Mandir, Above Trapti Bakery, Indore, Madhya Pradesh, India.",
    ),
  phonePrimary: varchar("phone_primary", { length: 20 }).notNull().default("+91 9893972345"),
  phoneSecondary: varchar("phone_secondary", { length: 20 }).notNull().default("+91 7509002026"),
  email: varchar({ length: 254 }).notNull().default("info@studyjunction.in"),
  officeHours: varchar("office_hours", { length: 180 })
    .notNull()
    .default("Please contact the institute to confirm current office hours."),
  mapEmbedUrl: text("map_embed_url").notNull().default(""),
  whatsappNumber: varchar("whatsapp_number", { length: 20 }).notNull().default("919893972345"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
