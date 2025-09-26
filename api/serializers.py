from rest_framework import serializers
from .models import Room, Category, Product, Order, OrderItem, ProductImage
from django.contrib.auth.models import User


class RoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = ('id', 'code', 'host', 'guest_can_pause',
                   'votes_to_skip', 'created_at')   



class CreateRoomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = ('guest_can_pause', 'votes_to_skip')


# -------------------- ECOMMERCE SERIALIZERS --------------------
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            'id', 'name', 'slug', 'description'
        ]


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    images = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'kind', 'category', 'price_cents', 'stock',
            'image_url', 'short_description', 'description', 'created_at', 'images'
        ]

    def get_images(self, obj):
        return [
            {
                'url': img.url,
                'alt': img.alt,
            }
            for img in obj.images.all()
        ]


class OrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'unit_price_cents']


class CreateOrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['product', 'quantity', 'unit_price_cents']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'created_at', 'customer_name', 'customer_email',
            'shipping_address', 'total_cents', 'items'
        ]


class CreateOrderSerializer(serializers.ModelSerializer):
    items = CreateOrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ['customer_name', 'customer_email', 'shipping_address', 'items']

    def create(self, validated_data):
        items_data = validated_data.pop('items', [])
        order = Order.objects.create(**validated_data)
        total_cents = 0
        for item in items_data:
            product = item['product']
            quantity = item.get('quantity', 1)
            unit_price_cents = item.get('unit_price_cents') or product.price_cents
            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=quantity,
                unit_price_cents=unit_price_cents,
            )
            total_cents += quantity * unit_price_cents
            if product.stock >= quantity:
                product.stock -= quantity
                product.save(update_fields=['stock'])
        order.total_cents = total_cents
        order.save(update_fields=['total_cents'])
        return order


# -------------------- AUTH SERIALIZERS --------------------
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "is_staff"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class UpdateProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["email", "first_name", "last_name"]