from rest_framework import serializers
from .models import Course, Enrollment, Grade, Attendance, Assignment, AssignmentSubmission
from user.serializers import UserSerializer, StudentSerializer


class CourseSerializer(serializers.ModelSerializer):
    """Serializer for Course model"""
    
    instructor_name = serializers.CharField(source='instructor.full_name', read_only=True)
    enrolled_count = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Course
        fields = [
            'id', 'code', 'name', 'description', 'credits', 'semester',
            'program', 'instructor', 'instructor_name', 'max_students',
            'enrolled_count', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class EnrollmentSerializer(serializers.ModelSerializer):
    """Serializer for Enrollment model"""
    
    student_name = serializers.CharField(source='student.user.full_name', read_only=True)
    student_enrollment_number = serializers.CharField(source='student.enrollment_number', read_only=True)
    course_name = serializers.CharField(source='course.name', read_only=True)
    course_code = serializers.CharField(source='course.code', read_only=True)
    
    class Meta:
        model = Enrollment
        fields = [
            'id', 'student', 'student_name', 'student_enrollment_number', 'course', 'course_name',
            'course_code', 'enrollment_date', 'status'
        ]
        read_only_fields = ['id', 'enrollment_date']


class GradeSerializer(serializers.ModelSerializer):
    """Serializer for Grade model"""
    
    student_name = serializers.CharField(source='enrollment.student.user.full_name', read_only=True)
    course_name = serializers.CharField(source='enrollment.course.name', read_only=True)
    course_code = serializers.CharField(source='enrollment.course.code', read_only=True)
    
    class Meta:
        model = Grade
        fields = [
            'id', 'enrollment', 'student_name', 'course_code', 'course_name',
            'midterm_marks', 'final_marks', 'total_marks', 'letter_grade',
            'remarks', 'updated_at'
        ]
        read_only_fields = ['id', 'updated_at', 'total_marks', 'letter_grade']
    
    def update(self, instance, validated_data):
        """Update and calculate total when marks change"""
        instance = super().update(instance, validated_data)
        instance.calculate_total()
        return instance


class AttendanceSerializer(serializers.ModelSerializer):
    """Serializer for Attendance model"""
    
    student_name = serializers.CharField(source='enrollment.student.user.full_name', read_only=True)
    course_name = serializers.CharField(source='enrollment.course.name', read_only=True)
    marked_by_name = serializers.CharField(source='marked_by.full_name', read_only=True)
    
    class Meta:
        model = Attendance
        fields = [
            'id', 'enrollment', 'student_name', 'course_name', 'date',
            'status', 'marked_by', 'marked_by_name', 'remarks', 'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'marked_by']


class AssignmentSerializer(serializers.ModelSerializer):
    """Serializer for Assignment model"""
    
    course_name = serializers.CharField(source='course.name', read_only=True)
    
    class Meta:
        model = Assignment
        fields = [
            'id', 'course', 'course_name', 'title', 'description',
            'due_date', 'total_marks', 'attachment', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class AssignmentSubmissionSerializer(serializers.ModelSerializer):
    """Serializer for AssignmentSubmission model"""
    
    student_name = serializers.CharField(source='student.user.full_name', read_only=True)
    assignment_title = serializers.CharField(source='assignment.title', read_only=True)
    graded_by_name = serializers.CharField(source='graded_by.full_name', read_only=True)
    
    class Meta:
        model = AssignmentSubmission
        fields = [
            'id', 'assignment', 'assignment_title', 'student', 'student_name',
            'submission_file', 'submitted_at', 'marks_obtained', 'feedback',
            'graded_at', 'graded_by', 'graded_by_name'
        ]
        read_only_fields = ['id', 'submitted_at', 'graded_at']
