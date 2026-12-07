# Study Junction – Educational Website

**Website:** https://www.studyjunction.info/

Study Junction is an educational platform designed to provide students with easy access to learning resources and academic information through a user-friendly website.

## 🚀 Project Overview

Study Junction aims to create a centralized educational platform where students can explore study materials, access useful academic resources, and benefit from a smooth and responsive learning experience.

The website is developed using modern web technologies with Django as the backend framework and PostgreSQL as the database.

## ✨ Features

- Modern and responsive user interface
- User-friendly website navigation
- Dynamic website functionality
- Django-powered backend
- PostgreSQL database integration
- Organized educational content
- Secure database connectivity
- Responsive design for desktop and mobile devices
- Smooth transitions and modern visual effects

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and design |
| JavaScript | Interactive functionality |
| Python | Backend programming |
| Django | Backend framework |
| PostgreSQL | Database management |
| Git & GitHub | Version control and hosting code |

## 📂 Project Structure

```text
Study-Junction/
│
├── manage.py
├── requirements.txt
├── README.md
│
├── project/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── app/
│   ├── models.py
│   ├── views.py
│   ├── urls.py
│   └── admin.py
│
├── templates/
│   └── HTML files
│
├── static/
│   ├── css/
│   ├── js/
│   └── images/
│
└── .gitignore
```

*Note: Adjust the folder structure according to your actual project.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd Study-Junction
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate Virtual Environment

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure PostgreSQL

Create a PostgreSQL database and configure your database credentials in Django settings or environment variables.

Example environment variables:

```env
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=your_database_host
DB_PORT=5432
```

Do not upload real database passwords or secret keys to GitHub.

### 7. Apply Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 8. Run the Development Server

```bash
python manage.py runserver
```

Open your browser:

```text
http://127.0.0.1:8000/
```

## 🌐 Live Website

Visit the website:

https://www.studyjunction.info/

## 💰 Project Cost Estimation

| Description | Estimated Cost |
|---|---:|
| Website Development | ₹20,000 |
|
