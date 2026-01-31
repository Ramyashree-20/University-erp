import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erp.settings')
django.setup()

from user.models import User, Student

print("--- DEBUG REPORT ---")
# Check the user likely logged in (student0@test.com?)
# Or just search by name
users = User.objects.filter(full_name__icontains='Student Name 0')

for u in users:
    print(f"User ID: {u.id}")
    print(f"Email: {u.email}")
    try:
        sp = u.student_profile
        print(f"Has Student Profile: YES (ID: {sp.id}, Enrollment: {sp.enrollment_number})")
    except:
        print(f"Has Student Profile: NO")
    print("-" * 20)

print("Total Students in DB:", Student.objects.count())
