import os
import django
import random
from datetime import date, timedelta
from decimal import Decimal

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erp.settings')
django.setup()

from finance.models import Payment
from admission.models import Application
from user.models import Student, User

def seed_data():
    print("Seeding Dashboard Data...")

    # 1. Seed Admission Applications
    apps_data = [
        ("John Doe", "john.doe@example.com", "btech", "pending"),
        ("Jane Smith", "jane.smith@example.com", "mba", "under_review"),
        ("Robert Brown", "robert.b@example.com", "bsc", "approved"),
        ("Emily White", "emily.w@example.com", "mtech", "pending"),
        ("Michael Green", "michael.g@example.com", "bba", "rejected"),
    ]

    for name, email, prog, status in apps_data:
        if not Application.objects.filter(email=email).exists():
            Application.objects.create(
                applicant_name=name,
                email=email,
                phone="1234567890",
                date_of_birth=date(2000, 1, 1),
                address="123 Street",
                program=prog,
                previous_qualification="High School",
                previous_institution="Test School",
                previous_percentage=85.5,
                status=status
            )
            print(f"Created Application: {name} ({status})")
        else:
            print(f"Application {name} already exists.")

    # 2. Seed Finance Payments
    # Find a student to attach payments to
    students = Student.objects.all()
    if not students.exists():
        print("No students found to attach payments to! Please ensure a Student user exists.")
        # Try to find user student0
        try:
            u = User.objects.get(email='student0@test.com')
            # Create profile if missing (unlikely given previous context)
            if not hasattr(u, 'student_profile'):
                 s = Student.objects.create(user=u, enrollment_number="EN202400", program="btech", semester=1, admission_date=date.today())
                 students = [s]
            else:
                 students = [u.student_profile]
        except User.DoesNotExist:
             print("User student0@test.com not found. Creating dummy student.")
             # ... skip for now if too complex
             return

    student = students[0] # Use the first available student
    
    payments_data = [
        (15000.00, "online", "completed", "TXN1001"),
        (5000.00, "cash", "pending", "TXN1002"),
        (25000.00, "bank_transfer", "completed", "TXN1003"),
    ]

    for amount, method, status, txn_id in payments_data:
        if not Payment.objects.filter(transaction_id=txn_id).exists():
            Payment.objects.create(
                student=student,
                amount=Decimal(amount),
                payment_method=method,
                transaction_id=txn_id,
                status=status,
                semester=1,
                academic_year="2024-25"
            )
            print(f"Created Payment: {txn_id} - {amount}")
        else:
            print(f"Payment {txn_id} already exists.")

if __name__ == '__main__':
    seed_data()
