from django.db import models
from user.models import Student, User
from django.core.validators import MinValueValidator
from decimal import Decimal


class FeeStructure(models.Model):
    """Fee structure for different programs"""
    
    PROGRAM_CHOICES = [
        ('btech', 'B.Tech'),
        ('mtech', 'M.Tech'),
        ('bsc', 'B.Sc'),
        ('msc', 'M.Sc'),
        ('bba', 'BBA'),
        ('mba', 'MBA'),
        ('phd', 'Ph.D'),
    ]
    
    program = models.CharField(max_length=50, choices=PROGRAM_CHOICES)
    semester = models.IntegerField()
    academic_year = models.CharField(max_length=10)  # e.g., "2024-25"
    
    tuition_fee = models.DecimalField(max_digits=10, decimal_places=2)
    library_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    lab_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    sports_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    other_fees = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_fee = models.DecimalField(max_digits=10, decimal_places=2)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ['program', 'semester', 'academic_year']
        ordering = ['program', 'semester']
    
    def __str__(self):
        return f"{self.get_program_display()} - Sem {self.semester} ({self.academic_year})"
    
    def save(self, *args, **kwargs):
        """Calculate total fee before saving"""
        self.total_fee = (
            self.tuition_fee + self.library_fee + self.lab_fee +
            self.sports_fee + self.other_fees
        )
        super().save(*args, **kwargs)


class Payment(models.Model):
    """Student fee payments"""
    
    PAYMENT_STATUS = [
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
        ('refunded', 'Refunded'),
    ]
    
    PAYMENT_METHODS = [
        ('cash', 'Cash'),
        ('card', 'Card'),
        ('online', 'Online'),
        ('cheque', 'Cheque'),
        ('bank_transfer', 'Bank Transfer'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('0.01'))])
    payment_date = models.DateTimeField(auto_now_add=True)
    payment_method = models.CharField(max_length=50, choices=PAYMENT_METHODS)
    transaction_id = models.CharField(max_length=100, unique=True)
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS, default='pending')
    
    semester = models.IntegerField()
    academic_year = models.CharField(max_length=10)
    
    processed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='processed_payments')
    remarks = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-payment_date']
    
    def __str__(self):
        return f"{self.student.user.full_name} - ₹{self.amount} ({self.status})"


class Scholarship(models.Model):
    """Scholarship management"""
    
    name = models.CharField(max_length=255)
    description = models.TextField()
    amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('0.01'))])
    eligibility_criteria = models.TextField()
    max_recipients = models.IntegerField(default=10)
    academic_year = models.CharField(max_length=10)
    is_active = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name} ({self.academic_year})"


class ScholarshipApplication(models.Model):
    """Student scholarship applications"""
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('under_review', 'Under Review'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='scholarship_applications')
    scholarship = models.ForeignKey(Scholarship, on_delete=models.CASCADE, related_name='applications')
    application_date = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    reason = models.TextField()  # Why student needs scholarship
    supporting_documents = models.FileField(upload_to='scholarships/', blank=True, null=True)
    
    approved_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='approved_scholarships')
    approval_date = models.DateTimeField(null=True, blank=True)
    remarks = models.TextField(blank=True)
    
    class Meta:
        unique_together = ['student', 'scholarship']
        ordering = ['-application_date']
    
    def __str__(self):
        return f"{self.student.user.full_name} - {self.scholarship.name}"


class Invoice(models.Model):
    """Fee invoices"""
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='invoices')
    invoice_number = models.CharField(max_length=50, unique=True)
    fee_structure = models.ForeignKey(FeeStructure, on_delete=models.PROTECT)
    
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    paid_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    due_date = models.DateField()
    is_paid = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Invoice {self.invoice_number} - {self.student.user.full_name}"
    
    @property
    def balance_amount(self):
        """Calculate remaining balance"""
        return self.total_amount - self.paid_amount - self.discount_amount
    
    def update_payment_status(self):
        """Update payment status based on paid amount"""
        if self.paid_amount + self.discount_amount >= self.total_amount:
            self.is_paid = True
        else:
            self.is_paid = False
        self.save()
