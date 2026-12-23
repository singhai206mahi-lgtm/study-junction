# Study Junction – Complete Django Website

A locally runnable Django + SQLite coaching institute website for Study Junction.

## Included
- Home, About, Courses, Facilities, Gallery, Testimonials and Contact pages
- Admission enquiry and contact forms saved to SQLite
- Django Admin content management for courses, subjects, faculty, enquiries, gallery, testimonials, facilities, announcements and institute details
- Responsive layouts, mobile navigation, scroll reveals, hover/mirror-inspired card effects, gallery lightbox and WhatsApp link
- Windows setup and run batch files

## Requirements
- Windows 10/11
- Python 3.10 or newer
- Internet connection during initial dependency installation (for pip packages). The Django website itself runs locally. Google Fonts, Font Awesome CDN and the embedded map need internet; core layout and forms remain usable without them.

## Quick start (Windows)
1. Extract the ZIP to your Desktop.
2. Open the `Study_Junction_Complete_Project` folder.
3. Double-click `setup.bat` and wait for it to finish.
4. Double-click `run.bat`.
5. Open http://127.0.0.1:8000/

## Create admin login
After setup, open Command Prompt in the project folder and run:
```bat
venv\Scripts\activate
python manage.py createsuperuser
```
Then open http://127.0.0.1:8000/admin/ and sign in.

## Admin content
The setup script runs `seed_demo`, which creates the six requested starter courses, their subjects, five special facilities and the supplied institute contact details if they do not already exist. These are editable in Django Admin. It does not create fake testimonials or fake faculty profiles.

To publish a testimonial, add it in Admin, verify that it is genuine, set `is_sample` off and `is_published` on. Gallery images and faculty profiles can be uploaded from Admin.

## Important content notes
- Institute name, address, phone numbers and email are prefilled from the supplied project brief.
- Office hours are deliberately editable and initially say to contact the institute to confirm current hours.
- No unverified history, founding year, student counts, results, faculty names or testimonials have been invented.
- The gallery displays an editable empty state until actual institute photographs are uploaded.
- The Google Maps embed searches the supplied address. Confirm the exact pin before using it for directions.
- Replace the local development `SECRET_KEY`, set `DEBUG = False`, configure `ALLOWED_HOSTS`, HTTPS, backups and a production database before public deployment.

## Useful commands
```bat
venv\Scripts\activate
python manage.py makemigrations
python manage.py migrate
python manage.py seed_demo
python manage.py createsuperuser
python manage.py runserver
```

## Project structure
```text
Study_Junction_Complete_Project/
  config/                 Django project settings and URLs
  core/                   Models, forms, views, admin and seed command
  templates/               Shared layout and seven pages
  static/css/              Responsive styling
  static/js/               Navigation, reveal and gallery interactions
  static/images/           Local SVG placeholder artwork
  media/                   Uploaded gallery/faculty media
  manage.py
  requirements.txt
  setup.bat
  run.bat
  README.md
```
