from django.db import models
from user.models import User
from django.utils import timezone


class Application(models.Model):
    """Student admission application"""
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('under_review', 'Under Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    
    PROGRAM_CHOICES = [
        ('btech', 'B.Tech'),
        ('mtech', 'M.Tech'),
        ('bsc', 'B.Sc'),
        ('msc', 'M.Sc'),
        ('bba', 'BBA'),
        ('mba', 'MBA'),
        ('phd', 'Ph.D'),
    ]
    
    # Applicant Information
    applicant_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    date_of_birth = models.DateField()
    address = models.TextField()
    
    # Academic Information
    program = models.CharField(max_length=50, choices=PROGRAM_CHOICES)
    previous_qualification = models.CharField(max_length=255)
    previous_institution = models.CharField(max_length=255)
    previous_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    
    # Application Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    application_date = models.DateTimeField(auto_now_add=True)
    reviewed_by = models.ForeignKey(
        User, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='reviewed_applications'
    )
    reviewed_date = models.DateTimeField(null=True, blank=True)
    remarks = models.TextField(blank=True)
    
    # If approved, link to created student
    student_created = models.BooleanField(default=False)
    
    class Meta:
        ordering = ['-application_date']
    
    def __str__(self):
        return f"{self.applicant_name} - {self.program} ({self.status})"
    
    def approve(self, reviewer):
        """Approve application"""
        self.status = 'approved'
        self.reviewed_by = reviewer
        self.reviewed_date = timezone.now()
        self.save()
    
    def reject(self, reviewer, remarks=''):
        """Reject application"""
        self.status = 'rejected'
        self.reviewed_by = reviewer
        self.reviewed_date = timezone.now()
        self.remarks = remarks
        self.save()


class Document(models.Model):
    """Application documents"""
    
    DOCUMENT_TYPES = [
        ('id_proof', 'ID Proof'),
        ('photo', 'Photograph'),
        ('certificate_10', '10th Certificate'),
        ('certificate_12', '12th Certificate'),
        ('transcript', 'Academic Transcript'),
        ('other', 'Other'),
    ]
    
    application = models.ForeignKey(
        Application, 
        on_delete=models.CASCADE, 
        related_name='documents'
    )
    document_type = models.CharField(max_length=50, choices=DOCUMENT_TYPES)
    file = models.FileField(upload_to='applications/%Y/%m/')
    uploaded_at = models.DateTimeField(auto_now_add=True)
    description = models.CharField(max_length=255, blank=True)
    
    class Meta:
        ordering = ['document_type']
    
    def __str__(self):
        return f"{self.application.applicant_name} - {self.get_document_type_display()}"
