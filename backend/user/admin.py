from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Role, Student


@admin.register(Role)
class RoleAdmin(admin.ModelAdmin):
    """Admin configuration for Role model"""
    list_display = ['name', 'display_name', 'created_at']
    search_fields = ['name', 'display_name']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Admin configuration for User model"""
    list_display = ['email', 'username', 'full_name', 'role', 'is_approved', 'is_active', 'date_joined']
    list_filter = ['is_active', 'is_approved', 'is_staff', 'role']
    search_fields = ['email', 'username', 'full_name']
    ordering = ['-date_joined']
    
    fieldsets = (
        (None, {'fields': ('email', 'username', 'password')}),
        ('Personal Info', {'fields': ('full_name', 'phone', 'profile_picture')}),
        ('Permissions', {'fields': ('role', 'is_active', 'is_staff', 'is_superuser', 'is_approved')}),
        ('Tracking', {'fields': ('approved_by', 'created_by')}),
        ('Important dates', {'fields': ('last_login', 'date_joined')}),
    )
    
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'username', 'full_name', 'password1', 'password2', 'role'),
        }),
    )
    
    readonly_fields = ['date_joined', 'last_login']


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    """Admin configuration for Student model"""
    list_display = ['enrollment_number', 'get_student_name', 'program', 'semester', 'status', 'admission_date']
    list_filter = ['program', 'status', 'year', 'semester']
    search_fields = ['enrollment_number', 'user__full_name', 'user__email']
    ordering = ['-created_at']
    
    fieldsets = (
        ('User', {'fields': ('user',)}),
        ('Academic Info', {'fields': ('enrollment_number', 'program', 'semester', 'year', 'admission_date', 'status')}),
        ('Additional Info', {'fields': ('address', 'emergency_contact')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at')}),
    )
    
    readonly_fields = ['created_at', 'updated_at']
    
    def get_student_name(self, obj):
        return obj.user.full_name
    get_student_name.short_description = 'Student Name'
