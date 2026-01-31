from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from datetime import date
from django.db.models import Count
from .models import Course, Enrollment, Grade, Attendance, Assignment, AssignmentSubmission
from .serializers import (
    CourseSerializer, EnrollmentSerializer, GradeSerializer,
    AttendanceSerializer, AssignmentSerializer, AssignmentSubmissionSerializer
)


class CourseViewSet(viewsets.ModelViewSet):
    """ViewSet for managing courses"""
    queryset = Course.objects.all()
    serializer_class =  CourseSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Course.objects.all()
        program = self.request.query_params.get('program', None)
        semester = self.request.query_params.get('semester', None)
        instructor_id = self.request.query_params.get('instructor', None)
        
        if program:
            queryset = queryset.filter(program=program)
        if semester:
            queryset = queryset.filter(semester=semester)
        if instructor_id:
            queryset = queryset.filter(instructor_id=instructor_id)
            
        return queryset


class EnrollmentViewSet(viewsets.ModelViewSet):
    """ViewSet for managing student course enrollments"""
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Enrollment.objects.all()
        
        # Filter for Students: Only see own enrollments
        if self.request.user.role and self.request.user.role.name == 'student':
            if hasattr(self.request.user, 'student_profile'):
                queryset = queryset.filter(student=self.request.user.student_profile)
            else:
                queryset = queryset.none()

        student_id = self.request.query_params.get('student', None)
        course_id = self.request.query_params.get('course', None)
        status_param = self.request.query_params.get('status', None)
        
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if course_id:
            queryset = queryset.filter(course_id=course_id)
        if status_param:
            queryset = queryset.filter(status=status_param)
            
        return queryset


class GradeViewSet(viewsets.ModelViewSet):
    """ViewSet for managing grades"""
    queryset = Grade.objects.all()
    serializer_class = GradeSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Grade.objects.all()
        student_id = self.request.query_params.get('student', None)
        course_id = self.request.query_params.get('course', None)
        
        if student_id:
            queryset = queryset.filter(enrollment__student_id=student_id)
        if course_id:
            queryset = queryset.filter(enrollment__course_id=course_id)
            
        return queryset


class AttendanceViewSet(viewsets.ModelViewSet):
    """ViewSet for managing attendance"""
    queryset = Attendance.objects.all()
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Attendance.objects.all()
        student_id = self.request.query_params.get('student', None)
        course_id = self.request.query_params.get('course', None)
        date_param = self.request.query_params.get('date', None)
        
        if student_id:
            queryset = queryset.filter(enrollment__student_id=student_id)
        if course_id:
            queryset = queryset.filter(enrollment__course_id=course_id)
        if date_param:
            queryset = queryset.filter(date=date_param)
            
        return queryset
    
    def perform_create(self, serializer):
        serializer.save(marked_by=self.request.user)


class AssignmentViewSet(viewsets.ModelViewSet):
    """ViewSet for managing assignments"""
    queryset = Assignment.objects.all()
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Assignment.objects.all()
        course_id = self.request.query_params.get('course', None)
        
        if course_id:
            queryset = queryset.filter(course_id=course_id)
            
        return queryset


class AssignmentSubmissionViewSet(viewsets.ModelViewSet):
    """ViewSet for managing assignment submissions"""
    queryset = AssignmentSubmission.objects.all()
    serializer_class = AssignmentSubmissionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = AssignmentSubmission.objects.all()
        assignment_id = self.request.query_params.get('assignment', None)
        student_id = self.request.query_params.get('student', None)
        
        if assignment_id:
            queryset = queryset.filter(assignment_id=assignment_id)
        if student_id:
            queryset = queryset.filter(student_id=student_id)
            
        return queryset
    
    @action(detail=True, methods=['post'])
    def grade(self, request, pk=None):
        """Grade a submission"""
        submission = self.get_object()
        marks = request.data.get('marks_obtained')
        feedback = request.data.get('feedback', '')
        
        submission.marks_obtained = marks
        submission.feedback = feedback
        submission.graded_at = timezone.now()
        submission.graded_by = request.user
        submission.save()
        
        return Response({
            'message': 'Submission graded successfully',
            'submission': AssignmentSubmissionSerializer(submission).data
        })
