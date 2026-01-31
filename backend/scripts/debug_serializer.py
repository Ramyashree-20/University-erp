import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erp.settings')
django.setup()

from user.models import User
# Import Serializer directly
from user.serializers import UserSerializer

try:
    u = User.objects.get(email='student0@test.com')
    print(f"Testing User: {u.email} (ID: {u.id})")
    data = UserSerializer(u).data
    print("Serialized Keys:", list(data.keys()))
    print(f"Student ID Field Value: {data.get('student_id')}")
except Exception as e:
    print(f"Error: {e}")
