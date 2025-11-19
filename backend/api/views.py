from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import Product, Movement
from .serializers import ProductSerializer, MovementSerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class MovementViewSet(viewsets.ModelViewSet):
    queryset = Movement.objects.all().order_by('-created_at')
    serializer_class = MovementSerializer

    def perform_create(self, serializer):
        # Tenta pegar o usuário logado, senão pega o primeiro admin (para facilitar seu teste)
        user = self.request.user if self.request.user.is_authenticated else None
        if not user:
            from django.contrib.auth.models import User
            user = User.objects.first()
        serializer.save(user=user)