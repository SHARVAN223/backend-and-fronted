from django.shortcuts import render
from rest_framework import status, viewsets
from .models import Student
from .serilaizer import Stu_Serializer

# Create your views here.
class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = Stu_Serializer