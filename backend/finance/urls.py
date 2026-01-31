from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FeeStructureViewSet, PaymentViewSet, ScholarshipViewSet,
    ScholarshipApplicationViewSet, InvoiceViewSet
)

router = DefaultRouter()
router.register(r'fees', FeeStructureViewSet, basename='fee')
router.register(r'payments', PaymentViewSet, basename='payment')
router.register(r'scholarships', ScholarshipViewSet, basename='scholarship')
router.register(r'scholarship-applications', ScholarshipApplicationViewSet, basename='scholarship-application')
router.register(r'invoices', InvoiceViewSet, basename='invoice')

urlpatterns = [
    path('', include(router.urls)),
]
