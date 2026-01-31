from rest_framework import serializers
from .models import Application, Document
from user.models import User


class DocumentSerializer(serializers.ModelSerializer):
    """Serializer for Document model"""
    
    class Meta:
        model = Document
        fields = [
            'id', 'application', 'document_type', 'file', 
            'uploaded_at', 'description'
        ]
        read_only_fields = ['id', 'uploaded_at']


class ApplicationSerializer(serializers.ModelSerializer):
    """Serializer for Application model"""
    
    documents = DocumentSerializer(many=True, read_only=True)
    reviewed_by_name = serializers.CharField(
        source='reviewed_by.full_name', 
        read_only=True
    )
    status_display = serializers.CharField(
        source='get_status_display', 
        read_only=True
    )
    program_display = serializers.CharField(
        source='get_program_display', 
        read_only=True
    )
    
    class Meta:
        model = Application
        fields = [
            'id', 'applicant_name', 'email', 'phone', 'date_of_birth', 
            'address', 'program', 'program_display', 'previous_qualification',
            'previous_institution', 'previous_percentage', 'status', 
            'status_display', 'application_date', 'reviewed_by', 
            'reviewed_by_name', 'reviewed_date', 'remarks', 
            'student_created', 'documents'
        ]
        read_only_fields = [
            'id', 'application_date', 'reviewed_date', 
            'student_created', 'status_display', 'program_display'
        ]


class ApplicationCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating applications"""
    
    class Meta:
        model = Application
        fields = [
            'applicant_name', 'email', 'phone', 'date_of_birth',
            'address', 'program', 'previous_qualification',
            'previous_institution', 'previous_percentage'
        ]


class ApplicationListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for listing applications"""
    
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    program_display = serializers.CharField(source='get_program_display', read_only=True)
    document_count = serializers.IntegerField(
        source='documents.count',
        read_only=True
    )
    
    class Meta:
        model = Application
        fields = [
            'id', 'applicant_name', 'email', 'phone', 'program',
            'program_display', 'status', 'status_display', 
            'application_date', 'document_count'
        ]
