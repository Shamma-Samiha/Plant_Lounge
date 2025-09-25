from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/',include('api.urls')), #this is for api app
    path('',include('frontend.urls')) #this is for frontend app
]
