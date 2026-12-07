CREATE TABLE "announcements" (
	"id" serial PRIMARY KEY,
	"title" varchar(160) NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"start_date" date,
	"end_date" date
);
--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" serial PRIMARY KEY,
	"name" varchar(120) NOT NULL,
	"email" varchar(254) NOT NULL,
	"mobile" varchar(15) DEFAULT '' NOT NULL,
	"subject" varchar(160) DEFAULT '' NOT NULL,
	"message" text NOT NULL,
	"is_resolved" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "course_subjects" (
	"course_id" integer,
	"subject_id" integer,
	CONSTRAINT "course_subjects_pkey" PRIMARY KEY("course_id","subject_id")
);
--> statement-breakpoint
CREATE TABLE "courses" (
	"id" serial PRIMARY KEY,
	"title" varchar(160) NOT NULL,
	"level" varchar(60) DEFAULT '' NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"faculty_note" varchar(200) DEFAULT '' NOT NULL,
	"benefits" text DEFAULT '' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "facilities" (
	"id" serial PRIMARY KEY,
	"title" varchar(160) NOT NULL,
	"description" text NOT NULL,
	"icon" varchar(50) DEFAULT 'fa-star' NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "faculty" (
	"id" serial PRIMARY KEY,
	"name" varchar(120) NOT NULL,
	"qualification" varchar(160) DEFAULT '' NOT NULL,
	"subject" varchar(100) DEFAULT '' NOT NULL,
	"bio" text DEFAULT '' NOT NULL,
	"photo_url" text,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
CREATE TABLE "gallery_images" (
	"id" serial PRIMARY KEY,
	"title" varchar(120) NOT NULL,
	"category" varchar(30) DEFAULT 'campus' NOT NULL,
	"image_url" text NOT NULL,
	"caption" varchar(220) DEFAULT '' NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"display_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "institute_information" (
	"id" serial PRIMARY KEY,
	"name" varchar(120) DEFAULT 'Study Junction' NOT NULL,
	"address" text DEFAULT '245, USHA Nagar Extension, In front of Ranjit Hanuman Mandir, Above Trapti Bakery, Indore, Madhya Pradesh, India.' NOT NULL,
	"phone_primary" varchar(20) DEFAULT '+91 9893972345' NOT NULL,
	"phone_secondary" varchar(20) DEFAULT '+91 7509002026' NOT NULL,
	"email" varchar(254) DEFAULT 'info@studyjunction.in' NOT NULL,
	"office_hours" varchar(180) DEFAULT 'Please contact the institute to confirm current office hours.' NOT NULL,
	"map_embed_url" text DEFAULT '' NOT NULL,
	"whatsapp_number" varchar(20) DEFAULT '919893972345' NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "student_enquiries" (
	"id" serial PRIMARY KEY,
	"student_name" varchar(120) NOT NULL,
	"parent_name" varchar(120) NOT NULL,
	"mobile" varchar(15) NOT NULL,
	"email" varchar(254) DEFAULT '' NOT NULL,
	"student_class" varchar(40) NOT NULL,
	"stream" varchar(40) DEFAULT '' NOT NULL,
	"interested_subject" varchar(120) DEFAULT '' NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"status" varchar(20) DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "subjects" (
	"id" serial PRIMARY KEY,
	"name" varchar(100) NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "testimonials" (
	"id" serial PRIMARY KEY,
	"name" varchar(120) NOT NULL,
	"role" varchar(80) DEFAULT 'Student' NOT NULL,
	"quote" text NOT NULL,
	"rating" smallint DEFAULT 5 NOT NULL,
	"is_sample" boolean DEFAULT true NOT NULL,
	"is_published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "course_subjects" ADD CONSTRAINT "course_subjects_course_id_courses_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "course_subjects" ADD CONSTRAINT "course_subjects_subject_id_subjects_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE CASCADE;