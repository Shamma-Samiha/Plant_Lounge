from django.db import migrations


def seed_data(apps, schema_editor):
    Category = apps.get_model('api', 'Category')
    Product = apps.get_model('api', 'Product')

    categories = [
        ("Plants", "plants"),
        ("Cactus", "cactus"),
        ("Flower Plants", "flowers"),
        ("Succulents", "succulents"),
        ("Indoor", "indoor"),
        ("Outdoor", "outdoor"),
    ]

    slug_to_category = {}
    for name, slug in categories:
        cat, _ = Category.objects.get_or_create(name=name, slug=slug)
        slug_to_category[slug] = cat

    sample_products = [
        {
            "name": "Snake Plant",
            "slug": "snake-plant",
            "kind": "indoor",
            "category": slug_to_category.get("indoor"),
            "price_cents": 1999,
            "stock": 25,
            "image_url": "",
            "short_description": "Low maintenance indoor plant",
            "description": "The snake plant is a hardy indoor plant that purifies air.",
        },
        {
            "name": "Golden Barrel Cactus",
            "slug": "golden-barrel-cactus",
            "kind": "cactus",
            "category": slug_to_category.get("cactus"),
            "price_cents": 2499,
            "stock": 15,
            "image_url": "",
            "short_description": "Iconic round cactus",
            "description": "A striking cactus perfect for sunny spots.",
        },
        {
            "name": "Aloe Vera Succulent",
            "slug": "aloe-vera-succulent",
            "kind": "succulents",
            "category": slug_to_category.get("succulents"),
            "price_cents": 1299,
            "stock": 40,
            "image_url": "",
            "short_description": "Healing succulent",
            "description": "Aloe Vera is great for skin care and easy to grow.",
        },
        {
            "name": "Rose Plant",
            "slug": "rose-plant",
            "kind": "flowers",
            "category": slug_to_category.get("flowers"),
            "price_cents": 1799,
            "stock": 20,
            "image_url": "",
            "short_description": "Classic flower plant",
            "description": "Beautiful roses that bloom in season.",
        },
    ]

    for data in sample_products:
        Product.objects.get_or_create(slug=data["slug"], defaults=data)


def unseed_data(apps, schema_editor):
    Product = apps.get_model('api', 'Product')
    Category = apps.get_model('api', 'Category')
    Product.objects.filter(slug__in=[
        "snake-plant",
        "golden-barrel-cactus",
        "aloe-vera-succulent",
        "rose-plant",
    ]).delete()
    # Do not remove categories to avoid deleting user data


class Migration(migrations.Migration):
    dependencies = [
        ('api', '0002_category_order_alter_room_code_product_orderitem'),
    ]

    operations = [
        migrations.RunPython(seed_data, reverse_code=unseed_data),
    ]


