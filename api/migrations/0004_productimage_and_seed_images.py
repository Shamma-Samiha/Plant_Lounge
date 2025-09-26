from django.db import migrations, models


def seed_images(apps, schema_editor):
    Product = apps.get_model('api', 'Product')
    ProductImage = apps.get_model('api', 'ProductImage')

    # Use picsum to generate placeholder images; 23 per product minimum
    for product in Product.objects.all():
        existing = ProductImage.objects.filter(product=product).count()
        needed = max(0, 23 - existing)
        start_idx = existing
        for i in range(needed):
            idx = start_idx + i
            url = f"https://picsum.photos/seed/{product.slug}-{idx}/800/600"
            ProductImage.objects.create(
                product=product,
                url=url,
                alt=f"{product.name} #{idx+1}",
                sort_order=idx,
            )


def unseed_images(apps, schema_editor):
    ProductImage = apps.get_model('api', 'ProductImage')
    ProductImage.objects.all().delete()


class Migration(migrations.Migration):
    dependencies = [
        ('api', '0003_seed_initial_products'),
    ]

    operations = [
        migrations.CreateModel(
            name='ProductImage',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('url', models.URLField()),
                ('alt', models.CharField(blank=True, max_length=200)),
                ('sort_order', models.PositiveIntegerField(default=0)),
                ('product', models.ForeignKey(on_delete=models.deletion.CASCADE, related_name='images', to='api.product')),
            ],
            options={'ordering': ['sort_order', 'id']},
        ),
        migrations.RunPython(seed_images, reverse_code=unseed_images),
    ]


