# Niranjit Ranjan Sarma — Personal Portfolio Website

A premium, production-ready, full-stack personal portfolio website for **Niranjit Ranjan Sarma** — 2026 BE Data Science graduate and Python Full Stack Developer.

Built with **React.js** (frontend), **Django REST Framework** (backend), and **MySQL** (database).

---

## 🖥️ Tech Stack

| Layer       | Technologies                                     |
|-------------|--------------------------------------------------|
| **Frontend** | React.js, Vite, Framer Motion, Lucide React, Axios |
| **Backend**  | Django, Django REST Framework, django-cors-headers |
| **Database** | MySQL 8.0                                        |
| **Styling**  | Vanilla CSS, CSS Custom Properties, Glassmorphism |

---

## 📁 Project Structure

```
niranjit-portfolio/
├── backend/                  # Django REST API
│   ├── config/               # Django project settings
│   ├── portfolio/            # Portfolio app (models, views, serializers)
│   ├── .env                  # Environment variables (DO NOT commit)
│   ├── manage.py
│   ├── requirements.txt
│   └── venv/                 # Python virtual environment
│
├── frontend/                 # React + Vite app
│   ├── public/
│   │   └── assets/           # Profile photo, resume PDF
│   ├── src/
│   │   ├── components/       # React components (16 files)
│   │   ├── data/             # Fallback portfolio data
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css         # Complete CSS design system
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ and npm
- **Python** 3.10+
- **MySQL** 8.0 (running on port 3306)

### 1. Clone / Navigate to the project

```bash
cd d:\Projects\niranjit-portfolio
```

### 2. Set up the Backend

```bash
# Create and activate virtual environment
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install Python dependencies
pip install -r requirements.txt

# Configure environment variables
# Edit .env file with your MySQL credentials:
#   DATABASE_NAME=niranjit_portfolio
#   DATABASE_USER=root
#   DATABASE_PASSWORD=<your_password>

# Create the MySQL database
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS niranjit_portfolio;"

# Run migrations
python manage.py migrate

# Seed the database with resume data
python manage.py seed_data

# Create admin superuser
python manage.py createsuperuser

# Start the backend server
python manage.py runserver 8000
```

The backend API will be available at `http://localhost:8000/api/`

### 3. Set up the Frontend

```bash
# In a new terminal
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173/`

---

## 🔗 API Endpoints

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| GET    | `/api/profile/`        | Portfolio profile data   |
| GET    | `/api/skills/`         | Technical skills         |
| GET    | `/api/experience/`     | Work experience          |
| GET    | `/api/projects/`       | Projects                 |
| GET    | `/api/certifications/` | Certifications           |
| GET    | `/api/education/`      | Education history        |
| POST   | `/api/contact/`        | Submit contact message   |

---

## 🎨 Design Features

- **Dark Navy Theme** (#0B1020) with **Electric Cyan** (#22D3EE) accents
- Glassmorphism cards with backdrop blur
- Animated particle background in hero section
- Typewriter text effect
- Scroll-triggered entrance animations (Framer Motion)
- Animated number counters
- Project detail modals
- Vertical timeline for experience and education
- Responsive design (mobile-first, tested at 375px–1920px)
- Custom scrollbar
- Reduced motion support

---

## 🔒 Admin Dashboard

Access the Django admin panel at `http://localhost:8000/admin/`

- **Default credentials**: admin / admin123
- Manage all portfolio content: Profile, Skills, Experience, Projects, Certifications, Education
- View and manage contact form submissions

---

## 📦 Production Build

```bash
# Frontend production build
cd frontend
npm run build
# Output in frontend/dist/

# Backend production settings
# Update .env: DEBUG=False, add proper SECRET_KEY
# Configure ALLOWED_HOSTS
# Set up static file serving (whitenoise or nginx)
```

---

## 📄 License

This project is a personal portfolio. All content and data belong to **Niranjit Ranjan Sarma**.
