from django.urls import path
from . import views

urlpatterns = [
    path('', views.listing_view, name='listings'),
    path('<int:pk>/', views.delete_listing, name='delete_listing'),
]
