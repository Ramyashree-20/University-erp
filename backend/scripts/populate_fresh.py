from user.models import User, Role, Student
from faculty.models import Course, Enrollment, Attendance
from finance.models import Invoice, Payment, FeeStructure
from django.db import transaction
import random
from datetime import date, timedelta

print("🧹 Cleaning database...")

# Keep admin, delete others
User.objects.exclude(email='admin@test.com').delete()
Course.objects.all().delete()
FeeStructure.objects.all().delete()

print("🌱 Creating fresh data...")

# Roles
roles = {}
for r in ['student', 'faculty_staff']:
    roles[r] = Role.objects.get(name=r)

# 1. Faculties
faculties = []
for i in range(5):
    email = f"faculty{i}@test.com"
    u = User.objects.create_user(email=email, password='faculty123', username=f"fac{i}", 
                                 full_name=f"Prof. Faculty {i}", role=roles['faculty_staff'], 
                                 is_approved=True, is_active=True)
    faculties.append(u)

# 2. Courses
courses = []
subjects = ['Computer Science', 'Physics', 'Mathematics', 'Business', 'Economics']
for i, subj in enumerate(subjects):
    c = Course.objects.create(code=f"CRS{100+i}", name=f"Msg in {subj}", credits=4, 
                              semester=1, program='btech', instructor=faculties[i % len(faculties)], 
                              max_students=60)
    courses.append(c)

# 3. Fee Structure
fs = FeeStructure.objects.create(program='btech', semester=1, academic_year='2024-25', 
                                 tuition_fee=40000, library_fee=5000, lab_fee=3000, 
                                 total_fee=48000)

# 4. Students
for i in range(20):
    email = f"student{i}@test.com"
    u = User.objects.create_user(email=email, password='student123', username=f"stu{i}",
                                 full_name=f"Student Name {i}", role=roles['student'],
                                 is_approved=True, is_active=True)
    
    s = Student.objects.create(user=u, enrollment_number=f"EN{202400+i}", program='btech', 
                               semester=1, admission_date=date.today())
    
    # Enroll
    Enrollment.objects.create(student=s, course=random.choice(courses), 
                              semester=1, academic_year='2024-25', status='enrolled')
    
    # Invoice
    inv = Invoice.objects.create(student=s, fee_structure=fs, invoice_number=f"INV-{i}",
                                 total_amount=fs.total_fee, due_date=date.today())
    
    # 50% chance to pay
    if random.choice([True, False]):
        Payment.objects.create(student=s, amount=inv.total_amount, payment_method='online',
                               transaction_id=f"TXN{i}", status='completed', 
                               semester=1, academic_year='2024-25')
        inv.paid_amount = inv.total_amount
        inv.is_paid = True
        inv.save()

print("✅ DONE! Fresh data created.")
print("Login as student0@test.com / student123")
print("Login as faculty0@test.com / faculty123")
