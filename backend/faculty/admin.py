from django.contrib import admin
from .models import Course, Enrollment, Grade, Attendance, Assignment, AssignmentSubmission


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ['code', 'name', 'program', 'semester', 'credits', 'instructor']
    list_filter = ['program', 'semester', 'instructor']
    search_fields = ['code', 'name']


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['student', 'course', 'enrollment_date', 'status']
    list_filter = ['status', 'enrollment_date']
    search_fields = ['student__user__full_name', 'course__code']


@admin.register(Grade)
class GradeAdmin(admin.ModelAdmin):
    list_display = ['get_student', 'get_course', 'midterm_marks', 'final_marks', 'total_marks', 'letter_grade']
    list_filter = ['letter_grade']
    search_fields = ['enrollment__student__user__full_name', 'enrollment__course__code']
    
    def get_student(self, obj):
        return obj.enrollment.student.user.full_name
    get_student.short_description = 'Student'
    
    def get_course(self, obj):
        return obj.enrollment.course.code
    get_course.short_description = 'Course'


@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ['get_student', 'get_course', 'date', 'status', 'marked_by']
    list_filter = ['status', 'date']
    search_fields = ['enrollment__student__user__full_name', 'enrollment__course__code']
    
    def get_student(self, obj):
        return obj.enrollment.student.user.full_name
    get_student.short_description = 'Student'
    
    def get_course(self, obj):
        return obj.enrollment.course.code
    get_course.short_description = 'Course'


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
    list_display = ['title', 'course', 'due_date', 'total_marks']
    list_filter = ['course', 'due_date']
    search_fields = ['title', 'course__code']


@admin.register(AssignmentSubmission)
class AssignmentSubmissionAdmin(admin.ModelAdmin):
    list_display = ['get_student', 'assignment', 'submitted_at', 'marks_obtained', 'graded_by']
    list_filter = ['submitted_at', 'graded_at']
    search_fields = ['student__user__full_name', 'assignment__title']
    
    def get_student(self, obj):
        return obj.student.user.full_name
    get_student.short_description = 'Student'
