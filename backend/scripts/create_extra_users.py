import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erp.settings')
django.setup()

from user.models import User, Role

def create_user(email, username, password, role_name, full_name):
    try:
        role = Role.objects.get(name=role_name)
        if not User.objects.filter(email=email).exists():
            u = User.objects.create_user(username=username, email=email, password=password, role=role, full_name=full_name, is_approved=True)
            print(f"Created {role_name}: {email} (Pass: {password})")
        else:
            # Update password if exists to ensure we know it
            u = User.objects.get(email=email)
            u.set_password(password)
            u.save()
            print(f"Updated User {email} (Pass: {password}, Role: {u.role.name})")
    except Role.DoesNotExist:
        print(f"Role {role_name} not found!")
    except Exception as e:
        print(f"Error creating {email}: {e}")

print("Seeding Users...")
# Use specific usernames to avoid collisions
create_user('admission_officer@test.com', 'admission_officer', 'pass123', 'admission_officer', 'Admission Officer')
create_user('financial_officer@test.com', 'financial_officer', 'pass123', 'financial_officer', 'Financial Officer')
