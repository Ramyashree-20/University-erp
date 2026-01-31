from django.contrib import admin
from .models import Application, Document


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ['applicant_name', 'program', 'status', 'application_date', 'reviewed_by']
    list_filter = ['status', 'program', 'application_date']
    search_fields = ['applicant_name', 'email', 'phone']
    readonly_fields = ['application_date', 'reviewed_date']
    
    fieldsets = (
        ('Applicant Information', {
            'fields': ('applicant_name', 'email', 'phone', 'date_of_birth', 'address')
        }),
        ('Academic Information', {
            'fields': ('program', 'previous_qualification', 'previous_institution', 'previous_percentage')
        }),
        ('Application Status', {
            'fields': ('status', 'application_date', 'reviewed_by', 'reviewed_date', 'remarks', 'student_created')
        }),
    )


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ['application', 'document_type', 'uploaded_at']
    list_filter = ['document_type', 'uploaded_at']
    search_fields = ['application__applicant_name']
