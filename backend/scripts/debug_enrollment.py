import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erp.settings')
django.setup()

from faculty.models import Enrollment
count = Enrollment.objects.filter(student__id=5).count()
print(f"Enrollments for Student 5: {count}")
all_e = Enrollment.objects.all()
print(f"Total Enrollments: {all_e.count()}")
for e in all_e:
    print(f" - Enrollment {e.id}: Student {e.student.id} (User {e.student.user.id}) Course {e.course.id}")
