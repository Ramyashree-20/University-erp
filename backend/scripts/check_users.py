import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erp.settings')
django.setup()

from user.models import User

print(f"{'Email':<30} {'Username':<20} {'Role':<20} {'ID'}")
print("-" * 80)
for u in User.objects.all():
    r_name = u.role.name if u.role else "NO_ROLE"
    print(f"{u.email:<30} {u.username:<20} {r_name:<20} {u.id}")
