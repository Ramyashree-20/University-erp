from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from .models import Application, Document
from .serializers import (
    ApplicationSerializer, ApplicationCreateSerializer,
    ApplicationListSerializer, DocumentSerializer
)
from user.models import User, Role, Student
from datetime import date


class ApplicationViewSet(viewsets.ModelViewSet):
    """ViewSet for managing admission applications"""
    
    queryset = Application.objects.all()
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        """Return appropriate serializer based on action"""
        if self.action == 'list':
            return ApplicationListSerializer
        elif self.action == 'create':
            return ApplicationCreateSerializer
        return ApplicationSerializer
    
    def get_queryset(self):
        """Filter queryset based on user role and query params"""
        queryset = Application.objects.all()
        
        # Filter by status
        status_param = self.request.query_params.get('status', None)
        if status_param:
            queryset = queryset.filter(status=status_param)
        
        # Filter by program
        program = self.request.query_params.get('program', None)
        if program:
            queryset = queryset.filter(program=program)
        
        return queryset
    
    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        """
        Approve an application
        Creates student account if approved
        """
        application = self.get_object()
        
        if application.status == 'approved':
            return Response(
                {'error': 'Application already approved'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Approve the application
        application.approve(request.user)
        
        # Create student user if not already created
        if not application.student_created:
            try:
                # Get student role
                student_role = Role.objects.get(name='student')
                
                # Generate username from email
                username = application.email.split('@')[0]
                base_username = username
                counter = 1
                while User.objects.filter(username=username).exists():
                    username = f"{base_username}{counter}"
                    counter += 1
                
                # Create user
                user = User.objects.create(
                    email=application.email,
                    username=username,
                    full_name=application.applicant_name,
                    phone=application.phone,
                    role=student_role,
                    is_approved=True,
                    approved_by=request.user,
                    created_by=request.user
                )
                user.set_password('student123')  # Default password
                user.save()
                
                # Generate enrollment number
                current_year = date.today().year
                program_code = application.program.upper()[:4]
                last_student = Student.objects.filter(
                    enrollment_number__startswith=f"{current_year}{program_code}"
                ).order_by('-enrollment_number').first()
                
                if last_student:
                    last_num = int(last_student.enrollment_number[-4:])
                    new_num = last_num + 1
                else:
                    new_num = 1
                
                enrollment_number = f"{current_year}{program_code}{new_num:04d}"
                
                # Create student profile
                Student.objects.create(
                    user=user,
                    enrollment_number=enrollment_number,
                    program=application.program,
                    semester=1,
                    year=1,
                    admission_date=date.today(),
                    status='active',
                    address=application.address
                )
                
                application.student_created = True
                application.save()
                
                return Response({
                    'message': 'Application approved and student account created',
                    'enrollment_number': enrollment_number,
                    'default_password': 'student123',
                    'application': ApplicationSerializer(application).data
                })
                
            except Exception as e:
                return Response(
                    {'error': f'Application approved but student creation failed: {str(e)}'},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
        
        return Response({
            'message': 'Application approved',
            'application': ApplicationSerializer(application).data
        })
    
    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        """Reject an application"""
        application = self.get_object()
        
        if application.status == 'rejected':
            return Response(
                {'error': 'Application already rejected'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        remarks = request.data.get('remarks', '')
        application.reject(request.user, remarks)
        
        return Response({
            'message': 'Application rejected',
            'application': ApplicationSerializer(application).data
        })
    
    @action(detail=True, methods=['post'])
    def set_under_review(self, request, pk=None):
        """Set application status to under review"""
        application = self.get_object()
        application.status = 'under_review'
        application.save()
        
        return Response({
            'message': 'Application set to under review',
            'application': ApplicationSerializer(application).data
        })


class DocumentViewSet(viewsets.ModelViewSet):
    """ViewSet for managing application documents"""
    
    queryset = Document.objects.all()
    serializer_class = DocumentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        """Filter documents by application if specified"""
        queryset = Document.objects.all()
        
        application_id = self.request.query_params.get('application', None)
        if application_id:
            queryset = queryset.filter(application_id=application_id)
        
        return queryset
