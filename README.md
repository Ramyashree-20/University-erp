# 🎓 University ERP System

A comprehensive, full-stack Enterprise Resource Planning system for universities.
**Status: 100% Functional MVP**

---

## ⚡ Quick Start Command List

**1. Backend Terminal:**
```powershell
cd backend
.\venv\Scripts\activate
python manage.py runserver
```
*Backend runs on: http://localhost:8000*

**2. Frontend Terminal:**
```powershell
cd frontend
npm start
```
*Frontend runs on: http://localhost:3000*

---

## 🔐 Default Credentials

Use these accounts to test the different portals:

| Role | Email | Password | Access |
|------|-------|----------|--------|
| **Main Admin** | `admin@test.com` | `admin123` | Full Access, User Management, Analytics |
| **Student** | `student0@test.com` | `student123` | Student Portal, Fees, Courses |
| **Admission Officer** | `admission_officer@test.com` | `pass123` | Admission Dashboard, Application Reviews |
| **Financial Officer** | `financial_officer@test.com` | `pass123` | Finance Management, Payment Recording |
| **Faculty Staff** | `faculty1@test.com` | `faculty123` | Course Management, Grading |

---

## ✨ Features Implemented

### 1. **Core Architecture**
- **Role-Based Access Control**: 5 Distinct Roles with secure routing.
- **Professional UI**: Responsive Sidebar, Page Transitions, modern Glassmorphism design.
- **Clean Structure**: Organized Backend (Django) and Frontend (React) codebases.

### 2. **Modules**
#### 🏛️ **Admin Dashboard**
- **Visual Analytics**: Charts showing system stats.
- **User Management**: Create, Approve, and Manage all users.
- **Audit Logs**: Track recent activities.

#### 🎓 **Admission Portal**
- **Application Workflow**: Review applications -> Approve -> **Auto-Create Student Account**.
- **Status Tracking**: Pending, Under Review, Approved, Rejected.

#### 📚 **Student Portal**
- **My Profile**: View personal and academic details.
- **My Courses**: List of enrolled courses.
- **Fees & Payments**: View payment history and pending dues.

#### 🏫 **Faculty Portal**
- **Course Management**: View assigned courses.
- **Grading System**: Interface to grade students.

#### 💰 **Finance Portal**
- **Fee Management**: Track revenue.
- **Record Payments**: Manual entry form for student fee payments.

---

## �️ Project Structure (Cleaned)

```
uni-erp/
├── backend/            # Django REST API
│   ├── admission/      # Admission logic
│   ├── faculty/        # Course & Grading logic
│   ├── finance/        # Fee & Payment logic
│   ├── user/           # Auth & Role logic
│   ├── scripts/        # Utility scripts (seeding, debug)
│   ├── erp/            # Settings
│   └── manage.py       # Entry point
│
└── frontend/           # React Application
    ├── src/
    │   ├── admin/      # Admin pages
    │   ├── admission/  # Admission pages
    │   ├── faculty/    # Faculty pages
    │   ├── finance/    # Finance pages
    │   ├── student/    # Student pages
    │   ├── components/ # Shared UI (Layout, Transitions)
    │   └── App.js      # Main Routing
```

---

*This project is ready for demonstration and further development.*
