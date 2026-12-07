-- Starter content, ported from the original Django `seed_demo` management command.
INSERT INTO "subjects" ("name") VALUES
  ('Mathematics'), ('Science'), ('English'), ('Social Studies'), ('Hindi'),
  ('Physics'), ('Chemistry'), ('Biology'), ('Accountancy'), ('Business Studies'), ('Economics')
ON CONFLICT ("name") DO NOTHING;
--> statement-breakpoint
INSERT INTO "courses" ("title", "level", "description", "faculty_note", "benefits", "display_order") VALUES
  ('Class 9th – Foundation Course', 'Class 9', 'Build strong fundamentals and confidence across core school subjects.', 'Dedicated subject experts; contact the institute for current faculty details.', E'Concept-based learning\nRegular practice\nStructured revision', 1),
  ('Class 10th – Board Preparation', 'Class 10', 'Structured learning and revision to support board examination preparation.', 'Dedicated subject experts; contact the institute for current faculty details.', E'Concept-based learning\nRegular practice\nStructured revision', 2),
  ('Class 11th – Science', 'Class 11 · Science', 'Concept-focused learning across the science stream.', 'Dedicated subject experts; contact the institute for current faculty details.', E'Concept-based learning\nRegular practice\nStructured revision', 3),
  ('Class 11th – Commerce', 'Class 11 · Commerce', 'Build a clear understanding of commerce and business subjects.', 'Dedicated subject experts; contact the institute for current faculty details.', E'Concept-based learning\nRegular practice\nStructured revision', 4),
  ('Class 12th – Science', 'Class 12 · Science', 'Focused subject learning, practice and exam preparation.', 'Dedicated subject experts; contact the institute for current faculty details.', E'Concept-based learning\nRegular practice\nStructured revision', 5),
  ('Class 12th – Commerce', 'Class 12 · Commerce', 'Strengthen core commerce concepts and examination readiness.', 'Dedicated subject experts; contact the institute for current faculty details.', E'Concept-based learning\nRegular practice\nStructured revision', 6);
--> statement-breakpoint
INSERT INTO "course_subjects" ("course_id", "subject_id")
SELECT c."id", s."id"
FROM (VALUES
  ('Class 9th – Foundation Course', 'Mathematics'), ('Class 9th – Foundation Course', 'Science'), ('Class 9th – Foundation Course', 'English'), ('Class 9th – Foundation Course', 'Social Studies'), ('Class 9th – Foundation Course', 'Hindi'),
  ('Class 10th – Board Preparation', 'Mathematics'), ('Class 10th – Board Preparation', 'Science'), ('Class 10th – Board Preparation', 'English'), ('Class 10th – Board Preparation', 'Social Studies'), ('Class 10th – Board Preparation', 'Hindi'),
  ('Class 11th – Science', 'Physics'), ('Class 11th – Science', 'Chemistry'), ('Class 11th – Science', 'Biology'), ('Class 11th – Science', 'Mathematics'), ('Class 11th – Science', 'English'),
  ('Class 11th – Commerce', 'Accountancy'), ('Class 11th – Commerce', 'Business Studies'), ('Class 11th – Commerce', 'Economics'), ('Class 11th – Commerce', 'Mathematics'), ('Class 11th – Commerce', 'English'),
  ('Class 12th – Science', 'Physics'), ('Class 12th – Science', 'Chemistry'), ('Class 12th – Science', 'Biology'), ('Class 12th – Science', 'Mathematics'), ('Class 12th – Science', 'English'),
  ('Class 12th – Commerce', 'Accountancy'), ('Class 12th – Commerce', 'Business Studies'), ('Class 12th – Commerce', 'Economics'), ('Class 12th – Commerce', 'Mathematics'), ('Class 12th – Commerce', 'English')
) AS v("course_title", "subject_name")
JOIN "courses" c ON c."title" = v."course_title"
JOIN "subjects" s ON s."name" = v."subject_name"
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO "facilities" ("title", "description", "icon", "display_order") VALUES
  ('Individual Dedicated Subject Experts', 'Individual specialist teachers for every subject. Dedicated faculty support helps students receive focused attention and build a better understanding.', 'fa-user-graduate', 1),
  ('Monthly Academic Schedule', 'A schedule is shared at the start of every month, outlining upcoming topics and pre-planned test dates so students can stay organized.', 'fa-calendar-check', 2),
  ('Regular PTM Every Two Months', 'Parent–teacher meetings every two months review test scores and attendance, identify areas for support and plan for upcoming examinations.', 'fa-people-arrows', 3),
  ('Exam-Oriented Preparation During Exams', 'Dedicated exam preparation with important topics, regular revision, practice tests and assessments to improve examination readiness.', 'fa-clipboard-check', 4),
  ('Beyond Classroom – One Activity Every Month', 'Monthly activities may include picnics, turf cricket, career seminars and dedicated one-on-one student counselling.', 'fa-compass', 5);
--> statement-breakpoint
INSERT INTO "institute_information" ("name") VALUES ('Study Junction');
