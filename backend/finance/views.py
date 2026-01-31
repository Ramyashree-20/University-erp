from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from .models import FeeStructure, Payment, Scholarship, ScholarshipApplication, Invoice
from .serializers import (
    FeeStructureSerializer, PaymentSerializer, ScholarshipSerializer,
    ScholarshipApplicationSerializer, InvoiceSerializer
)


class FeeStructureViewSet(viewsets.ModelViewSet):
    """ViewSet for managing fee structures"""
    queryset = FeeStructure.objects.all()
    serializer_class = FeeStructureSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = FeeStructure.objects.all()
        program = self.request.query_params.get('program', None)
        semester = self.request.query_params.get('semester', None)
        academic_year = self.request.query_params.get('academic_year', None)
        
        if program:
            queryset = queryset.filter(program=program)
        if semester:
            queryset = queryset.filter(semester=semester)
        if academic_year:
            queryset = queryset.filter(academic_year=academic_year)
            
        return queryset


class PaymentViewSet(viewsets.ModelViewSet):
    """ViewSet for managing payments"""
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Payment.objects.all()
        student_id = self.request.query_params.get('student', None)
        status_param = self.request.query_params.get('status', None)
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if status_param:
            queryset = queryset.filter(status=status_param)
            
        return queryset
    
    def perform_create(self, serializer):
        serializer.save(processed_by=self.request.user)


class ScholarshipViewSet(viewsets.ModelViewSet):
    """ViewSet for managing scholarships"""
    queryset = Scholarship.objects.all()
    serializer_class = ScholarshipSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Scholarship.objects.all()
        is_active = self.request.query_params.get('is_active', None)
        academic_year = self.request.query_params.get('academic_year', None)
        
        if is_active is not None:
            queryset = queryset.filter(is_active=is_active.lower() == 'true')
        if academic_year:
            queryset = queryset.filter(academic_year=academic_year)
            
        return queryset


class ScholarshipApplicationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing scholarship applications"""
    queryset = ScholarshipApplication.objects.all()
    serializer_class = ScholarshipApplicationSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = ScholarshipApplication.objects.all()
        student_id = self.request.query_params.get('student', None)
        scholarship_id = self.request.query_params.get('scholarship', None)
        status_param = self.request.query_params.get('status', None)
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if scholarship_id:
            queryset = queryset.filter(scholarship_id=scholarship_id)
        if status_param:
            queryset = queryset.filter(status=status_param)
            
        return queryset
    
    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        """Approve scholarship application"""
        application = self.get_object()
        application.status = 'approved'
        application.approved_by = request.user
        application.approval_date = timezone.now()
        application.save()
        
        return Response({
            'message': 'Scholarship approved',
            'application': ScholarshipApplicationSerializer(application).data
        })
    
    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        """Reject scholarship application"""
        application = self.get_object()
        remarks = request.data.get('remarks', '')
        
        application.status = 'rejected'
        application.approved_by = request.user
        application.approval_date = timezone.now()
        application.remarks = remarks
        application.save()
        
        return Response({
            'message': 'Scholarship rejected',
            'application': ScholarshipApplicationSerializer(application).data
        })


class InvoiceViewSet(viewsets.ModelViewSet):
    """ViewSet for managing invoices"""
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Invoice.objects.all()
        student_id = self.request.query_params.get('student', None)
        is_paid = self.request.query_params.get('is_paid', None)
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if is_paid is not None:
            queryset = queryset.filter(is_paid=is_paid.lower() == 'true')
            
        return queryset
