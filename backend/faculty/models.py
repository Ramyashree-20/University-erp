from django.db import models
from user.models import User, Student
from django.core.validators import MinValueValidator, MaxValueValidator


class Course(models.Model):
    """Course model"""
    
    SEMESTER_CHOICES = [(i, f'Semester {i}') for i in range(1, 9)]
    
    code = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    credits = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(6)])
    semester = models.IntegerField(choices=SEMESTER_CHOICES)
    program = models.CharField(max_length=50)  # btech, mtech, etc.
    instructor = models.ForeignKey(
        User, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='courses_teaching'
    )
    max_students = models.IntegerField(default=60)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['code']
    
    def __str__(self):
        return f"{self.code} - {self.name}"
    
    @property
    def enrolled_count(self):
        return self.enrollments.filter(status='active').count()


class Enrollment(models.Model):
    """Student course enrollment"""
    
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('completed', 'Completed'),
        ('dropped', 'Dropped'),
        ('withdrawn', 'Withdrawn'),
    ]
    
    student = models.ForeignKey(
        Student, 
        on_delete=models.CASCADE, 
        related_name='enrollments'
    )
    course = models.ForeignKey(
        Course, 
        on_delete=models.CASCADE, 
        related_name='enrollments'
    )
    enrollment_date = models.DateField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    
    class Meta:
        unique_together = ['student', 'course']
        ordering = ['-enrollment_date']
    
    def __str__(self):
        return f"{self.student.user.full_name} - {self.course.code}"


class Grade(models.Model):
    """Student grades"""
    
    LETTER_GRADES = [
        ('A+', 'A+ (90-100)'),
        ('A', 'A (85-89)'),
        ('B+', 'B+ (80-84)'),
        ('B', 'B (75-79)'),
        ('C+', 'C+ (70-74)'),
        ('C', 'C (65-69)'),
        ('D', 'D (60-64)'),
        ('F', 'F (Below 60)'),
    ]
    
    enrollment = models.OneToOneField(Enrollment, on_delete=models.CASCADE, related_name='grade')
    midterm_marks = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        null=True, 
        blank=True,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    final_marks = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        null=True, 
        blank=True,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    total_marks = models.DecimalField(
        max_digits=5, 
        decimal_places=2, 
        null=True, 
        blank=True,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    letter_grade = models.CharField(max_length=2, choices=LETTER_GRADES, blank=True)
    remarks = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-total_marks']
    
    def __str__(self):
        return f"{self.enrollment.student.user.full_name} - {self.enrollment.course.code} ({self.letter_grade})"
    
    def calculate_total(self):
        """Calculate total marks (40% midterm + 60% final)"""
        if self.midterm_marks is not None and self.final_marks is not None:
            self.total_marks = (self.midterm_marks * 0.4) + (self.final_marks * 0.6)
            self.letter_grade = self.get_letter_grade(float(self.total_marks))
            self.save()
    
    @staticmethod
    def get_letter_grade(marks):
        """Get letter grade from marks"""
        if marks >= 90:
            return 'A+'
        elif marks >= 85:
            return 'A'
        elif marks >= 80:
            return 'B+'
        elif marks >= 75:
            return 'B'
        elif marks >= 70:
            return 'C+'
        elif marks >= 65:
            return 'C'
        elif marks >= 60:
            return 'D'
        else:
            return 'F'


class Attendance(models.Model):
    """Attendance records"""
    
    STATUS_CHOICES = [
        ('present', 'Present'),
        ('absent', 'Absent'),
        ('late', 'Late'),
        ('excused', 'Excused'),
    ]
    
    enrollment = models.ForeignKey(
        Enrollment, 
        on_delete=models.CASCADE,  
        related_name='attendance_records'
    )
    date = models.DateField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES)
    marked_by = models.ForeignKey(
        User, 
        on_delete=models.SET_NULL, 
        null=True,
        related_name='attendance_marked'
    )
    remarks = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['enrollment', 'date']
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.enrollment.student.user.full_name} - {self.enrollment.course.code} - {self.date} ({self.status})"


class Assignment(models.Model):
    """Course assignments"""
    
    course = models.ForeignKey(
        Course, 
        on_delete=models.CASCADE, 
        related_name='assignments'
    )
    title = models.CharField(max_length=255)
    description = models.TextField()
    due_date = models.DateTimeField()
    total_marks = models.IntegerField(validators=[MinValueValidator(1)])
    attachment = models.FileField(upload_to='assignments/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True) 
    
    class Meta:
        ordering = ['-due_date']
    
    def __str__(self):
        return f"{self.course.code} - {self.title}"


class AssignmentSubmission(models.Model):
    """Student assignment submissions"""
    
    assignment = models.ForeignKey(
        Assignment,
        on_delete=models.CASCADE,
        related_name='submissions'
    )
    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name='assignment_submissions'
    )
    submission_file = models.FileField(upload_to='submissions/')
    submitted_at = models.DateTimeField(auto_now_add=True)
    marks_obtained = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(0)]
    )
    feedback = models.TextField(blank=True)
    graded_at = models.DateTimeField(null=True, blank=True)
    graded_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='graded_assignments'
    )
    
    class Meta:
        unique_together = ['assignment', 'student']
        ordering = ['-submitted_at']
    
    def __str__(self):
        return f"{self.student.user.full_name} - {self.assignment.title}"
