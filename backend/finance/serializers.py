from rest_framework import serializers
from .models import FeeStructure, Payment, Scholarship, ScholarshipApplication, Invoice


class FeeStructureSerializer(serializers.ModelSerializer):
    """Serializer for FeeStructure"""
    program_display = serializers.CharField(source='get_program_display', read_only=True)
    
    class Meta:
        model = FeeStructure
        fields = [
            'id', 'program', 'program_display', 'semester', 'academic_year',
            'tuition_fee', 'library_fee', 'lab_fee', 'sports_fee',
            'other_fees', 'total_fee', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'total_fee', 'created_at', 'updated_at']


class PaymentSerializer(serializers.ModelSerializer):
    """Serializer for Payment"""
    student_name = serializers.CharField(source='student.user.full_name', read_only=True)
    processed_by_name = serializers.CharField(source='processed_by.full_name', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Payment
        fields = [
            'id', 'student', 'student_name', 'amount', 'payment_date',
            'payment_method', 'transaction_id', 'status', 'status_display',
            'semester', 'academic_year', 'processed_by', 'processed_by_name',
            'remarks', 'created_at'
        ]
        read_only_fields = ['id', 'payment_date', 'created_at']


class ScholarshipSerializer(serializers.ModelSerializer):
    """Serializer for Scholarship"""
    
    class Meta:
        model = Scholarship
        fields = [
            'id', 'name', 'description', 'amount', 'eligibility_criteria',
            'max_recipients', 'academic_year', 'is_active',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ScholarshipApplicationSerializer(serializers.ModelSerializer):
    """Serializer for ScholarshipApplication"""
    student_name = serializers.CharField(source='student.user.full_name', read_only=True)
    scholarship_name = serializers.CharField(source='scholarship.name', read_only=True)
    approved_by_name = serializers.CharField(source='approved_by.full_name', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = ScholarshipApplication
        fields = [
            'id', 'student', 'student_name', 'scholarship', 'scholarship_name',
            'application_date', 'status', 'status_display', 'reason',
            'supporting_documents', 'approved_by', 'approved_by_name',
            'approval_date', 'remarks'
        ]
        read_only_fields = ['id', 'application_date', 'approval_date']


class InvoiceSerializer(serializers.ModelSerializer):
    """Serializer for Invoice"""
    student_name = serializers.CharField(source='student.user.full_name', read_only=True)
    balance_amount = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    
    class Meta:
        model = Invoice
        fields = [
            'id', 'student', 'student_name', 'invoice_number',
            'fee_structure', 'total_amount', 'paid_amount',
            'discount_amount', 'balance_amount', 'due_date',
            'is_paid', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'balance_amount', 'created_at', 'updated_at']
