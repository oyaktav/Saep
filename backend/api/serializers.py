from rest_framework import serializers
from .models import Product, Movement

class ProductSerializer(serializers.ModelSerializer):
    is_low_stock = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = '__all__'

    def get_is_low_stock(self, obj):
        return obj.current_stock < obj.min_stock

class MovementSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)
    product_name = serializers.CharField(source='product.name', read_only=True)

    class Meta:
        model = Movement
        fields = '__all__'
        read_only_fields = ['user']