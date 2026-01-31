from rest_framework import serializers
from .models import User, Role, Student
from django.contrib.auth import authenticate


class RoleSerializer(serializers.ModelSerializer):
    """Serializer for Role model"""
    
    class Meta:
        model = Role
        fields = ['id', 'name', 'display_name', 'description']
        read_only_fields = ['id']


class UserSerializer(serializers.ModelSerializer):
    """Serializer for User model"""
    
    role_name = serializers.CharField(source='role.name', read_only=True)
    role_display_name = serializers.CharField(source='role.display_name', read_only=True)
    password = serializers.CharField(write_only=True, required=False)
    student_id = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = [
            'id', 'email', 'username', 'full_name', 'phone', 
            'profile_picture', 'role', 'role_name', 'role_display_name',
            'is_active', 'is_approved', 'is_staff', 
            'approved_by', 'created_by', 'date_joined', 
            'last_login', 'password', 'student_id'
        ]
        read_only_fields = ['id', 'date_joined', 'last_login']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def get_student_id(self, obj):
        try:
            return obj.student_profile.id
        except:
            return None
    
    def create(self, validated_data):
        """Create a new user with encrypted password"""
        password = validated_data.pop('password', None)
        user = User.objects.create(**validated_data)
        if password:
            user.set_password(password)
            user.save()
        return user
    
    def update(self, instance, validated_data):
        """Update user, handle password separately"""
        password = validated_data.pop('password', None)
        
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        
        if password:
            instance.set_password(password)
        
        instance.save()
        return instance


class StudentSerializer(serializers.ModelSerializer):
    """Serializer for Student model"""
    
    user = UserSerializer(read_only=True)
    user_id = serializers.IntegerField(write_only=True, required=False)
    
    class Meta:
        model = Student
        fields = [
            'id', 'user', 'user_id', 'enrollment_number', 'program',
            'semester', 'year', 'admission_date', 'status',
            'address', 'emergency_contact', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class LoginSerializer(serializers.Serializer):
    """Serializer for user login"""
    
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    
    def validate(self, data):
        """Validate login credentials"""
        email = data.get('email')
        password = data.get('password')
        
        if email and password:
            user = authenticate(email=email, password=password)
            
            if user:
                if not user.is_active:
                    raise serializers.ValidationError('User account is disabled.')
                if not user.is_approved:
                    raise serializers.ValidationError('User account is not approved yet.')
                data['user'] = user
            else:
                raise serializers.ValidationError('Invalid credentials.')
        else:
            raise serializers.ValidationError('Must include "email" and "password".')
        
        return data


class UserCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating new users"""
    
    password = serializers.CharField(write_only=True, required=True, min_length=8)
    role_name = serializers.CharField(write_only=True, required=False)
    
    class Meta:
        model = User
        fields = [
            'email', 'username', 'full_name', 'phone',
            'password', 'role', 'role_name', 'is_approved'
        ]
    
    def create(self, validated_data):
        """Create user with proper role assignment"""
        role_name = validated_data.pop('role_name', None)
        password = validated_data.pop('password')
        
        # Get or set role
        if role_name:
            try:
                role = Role.objects.get(name=role_name)
                validated_data['role'] = role
            except Role.DoesNotExist:
                pass
        
        user = User.objects.create(**validated_data)
        user.set_password(password)
        user.save()
        
        return user
