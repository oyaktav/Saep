from django.db import models
from django.contrib.auth.models import User

class Product(models.Model):
    code = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=200)
    min_stock = models.IntegerField(default=5)
    current_stock = models.IntegerField(default=0)
    specifications = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return self.name

class Movement(models.Model):
    TYPE_CHOICES = [('IN', 'Entrada'), ('OUT', 'Saída')]
    product = models.ForeignKey(Product, related_name='movements', on_delete=models.CASCADE)
    quantity = models.IntegerField()
    type = models.CharField(max_length=3, choices=TYPE_CHOICES)
    user = models.ForeignKey(User, on_delete=models.PROTECT)
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.pk:
            if self.type == 'IN':
                self.product.current_stock += self.quantity
            else:
                self.product.current_stock -= self.quantity
            self.product.save()
        super().save(*args, **kwargs)