"""
URL Configuration for University ERP
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # API endpoints
    path('api/auth/', include('user.urls')),          # Authentication endpoints
    path('api/users/', include('user.urls')),         # User management endpoints
    path('api/admission/', include('admission.urls')), # Admission endpoints
    path('api/faculty/', include('faculty.urls')),    # Faculty/Academic endpoints
    path('api/finance/', include('finance.urls')),    # Finance endpoints
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
