from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from user.models import Role, Student
from faculty.models import Course, Enrollment
from finance.models import Invoice, Payment, FeeStructure
import random
from datetime import date, timedelta
from decimal import Decimal
import traceback

User = get_user_model()

class Command(BaseCommand):
    help = 'Populates the database with realistic dummy data'

    def handle(self, *args, **kwargs):
        try:
            self.stdout.write('🌱 Starting data population...')
            
            # 1. Ensure Roles
            roles = ['main_admin', 'admission_officer', 'faculty_staff', 'financial_officer', 'student']
            role_objs = {}
            for r in roles:
                role_objs[r], _ = Role.objects.get_or_create(name=r)

            # 2. Faculties
            faculties = []
            for i in range(5):
                email = f"faculty{i}_{random.randint(100,999)}@uni.com"
                u, _ = User.objects.get_or_create(email=email, defaults={
                    'username': email.split('@')[0], 'full_name': f"Prof. {i}", 
                    'role': role_objs['faculty_staff'], 'is_approved': True, 'is_active': True
                })
                u.set_password('faculty123')
                u.save()
                faculties.append(u)

            # 3. Courses
            courses = []
            for i in range(5):
                code = f"CRS{100+i}"
                c, _ = Course.objects.get_or_create(code=code, defaults={
                    'name': f"Course {i}", 'credits': 4, 'semester': 1, 'program': 'btech',
                    'instructor': random.choice(faculties), 'max_students': 60
                })
                courses.append(c)

            # 4. Fee Structure (The part that was failing)
            print("Creating Fee Structures...")
            fs, _ = FeeStructure.objects.get_or_create(
                program='btech', semester=1, academic_year='2024-25',
                defaults={
                    'tuition_fee': 40000, 'library_fee': 5000, 
                    'lab_fee': 3000, 'total_fee': 48000
                }
            )
            print("Fee Structure Created.")

            # 5. Students & Invoices
            print("Creating Students...")
            for i in range(20):
                email = f"stud{i}_{random.randint(1000,9999)}@uni.com"
                u, _ = User.objects.get_or_create(email=email, defaults={
                    'username': email.split('@')[0], 'full_name': f"Student {i}",
                    'role': role_objs['student'], 'is_approved': True, 'is_active': True
                })
                u.set_password('student123')
                u.save()
                
                s, _ = Student.objects.get_or_create(user=u, defaults={
                    'enrollment_number': f"EN{2024000+i}_{random.randint(100,999)}",
                    'program': 'btech', 'semester': 1, 'admission_date': date.today()
                })
                
                # Enroll
                Enrollment.objects.get_or_create(student=s, course=random.choice(courses), defaults={
                    'semester': 1, 'academic_year': '2024-25', 'status': 'enrolled'
                })

                # Invoice
                Invoice.objects.create(
                    student=s, fee_structure=fs, 
                    invoice_number=f"INV-{s.enrollment_number}-{random.randint(1000,9999)}",
                    total_amount=fs.total_fee, due_date=date.today()
                )
            
            self.stdout.write('✅ SUCCESS! Data populated.')
            
        except Exception:
            traceback.print_exc()
