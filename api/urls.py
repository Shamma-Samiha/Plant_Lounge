from django.urls import path
from .views import (
    RoomView, CreateRoomView, GetRoom, JoinRoom, UserInRoom, LeaveRoom,
    ProductListView, ProductDetailView, CategoryListView, OrderCreateView,
    RegisterView, LoginView, LogoutView, MeView, ProductByCategoryListView,
    AdminStockUpdateView, AdminStatsView
)

urlpatterns = [
    path('room', RoomView.as_view()),
    path('create-room', CreateRoomView.as_view()),
    path('get-room', GetRoom.as_view()),
    path('join-room', JoinRoom.as_view()),
    path('user-in-room', UserInRoom.as_view()),
    path('leave-room', LeaveRoom.as_view()),
    # Ecommerce endpoints
    path('products', ProductListView.as_view()),
    path('products/<slug:slug>', ProductDetailView.as_view()),
    path('categories', CategoryListView.as_view()),
    path('orders', OrderCreateView.as_view()),
    path('categories/<slug:category_slug>/products', ProductByCategoryListView.as_view()),
    # Auth
    path('auth/register', RegisterView.as_view()),
    path('auth/login', LoginView.as_view()),
    path('auth/logout', LogoutView.as_view()),
    path('auth/me', MeView.as_view()),
    # Admin
    path('admin/stock-update', AdminStockUpdateView.as_view()),
    path('admin/stats', AdminStatsView.as_view()),
]