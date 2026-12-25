from django.urls import path

from .views import (
    EmployeeDetailView,
    EmployeeListCreateView,
    DepartmentDetailView,
    DepartmentListCreateView,
)

urlpatterns = [
    #Department path
    path('departments/', DepartmentListCreateView.as_view()),
    path('departments/<int:pk>/',DepartmentDetailView.as_view()),

    #Employees path
    path('employees/', EmployeeListCreateView.as_view()),
    path('employees/<int:pk>/', EmployeeDetailView.as_view()),
]