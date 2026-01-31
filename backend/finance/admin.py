from django.contrib import admin
from .models import FeeStructure, Payment, Scholarship, ScholarshipApplication, Invoice


@admin.register(FeeStructure)
class FeeStructureAdmin(admin.ModelAdmin):
    list_display = ['program', 'semester', 'academic_year', 'total_fee']
    list_filter = ['program', 'semester', 'academic_year']
    search_fields = ['program', 'academic_year']


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['student', 'amount', 'payment_method', 'status', 'payment_date', 'processed_by']
    list_filter = ['status', 'payment_method', 'payment_date']
    search_fields = ['student__user__full_name', 'transaction_id']


@admin.register(Scholarship)
class ScholarshipAdmin(admin.ModelAdmin):
    list_display = ['name', 'amount', 'academic_year', 'max_recipients', 'is_active']
    list_filter = ['is_active', 'academic_year']
    search_fields = ['name']


@admin.register(ScholarshipApplication)
class ScholarshipApplicationAdmin(admin.ModelAdmin):
    list_display = ['student', 'scholarship', 'status', 'application_date', 'approved_by']
    list_filter = ['status', 'application_date']
    search_fields = ['student__user__full_name', 'scholarship__name']


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = ['invoice_number', 'student', 'total_amount', 'paid_amount', 'is_paid', 'due_date']
    list_filter = ['is_paid', 'due_date']
    search_fields = ['invoice_number', 'student__user__full_name']
