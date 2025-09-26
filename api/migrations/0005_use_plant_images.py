from django.db import migrations


PLANT_IMAGES = {
    # Indoor plants
    'indoor': [
        'https://images.unsplash.com/photo-1516397281156-ca07cf9746fc?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1501004318641-268f9e1b0a34?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1522184216315-d475dfc195ae?q=80&w=1200&auto=format&fit=crop',
    ],
    # Cactus
    'cactus': [
        'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1501004318641-5cfb2c98b5eb?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop',
    ],
    # Succulents
    'succulents': [
        'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1459664018906-085c36f472af?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1446071103084-c257b5f70672?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1512621425530-1f1536f6df16?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1463320726281-696a485928c7?q=80&w=1200&auto=format&fit=crop',
    ],
    # Flower plants
    'flowers': [
        'https://images.unsplash.com/photo-1468327768560-75b778cbb551?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1424243022097-1d37f5f6e6ca?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1501004318641-2f3e3f0b1a4f?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1435783459217-ee7fe5414abe?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=1200&auto=format&fit=crop',
    ],
    # Outdoor plants / garden
    'outdoor': [
        'https://images.unsplash.com/photo-1465301055284-72f355cfd745?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1483794344563-d27a8d18014e?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?q=80&w=1200&auto=format&fit=crop',
    ],
}


def update_images(apps, schema_editor):
    Product = apps.get_model('api', 'Product')
    ProductImage = apps.get_model('api', 'ProductImage')

    for product in Product.objects.all():
        kind = product.kind if product.kind in PLANT_IMAGES else 'indoor'
        urls = PLANT_IMAGES[kind]
        # Clear existing images for consistency
        ProductImage.objects.filter(product=product).delete()
        # Create at least 23 images by cycling through the curated list
        created = []
        for i in range(23):
            url = urls[i % len(urls)]
            img = ProductImage.objects.create(
                product=product,
                url=url,
                alt=f"{product.name} image {i+1}",
                sort_order=i,
            )
            created.append(img)
        # Set primary/card image
        if created:
            product.image_url = created[0].url
            product.save(update_fields=['image_url'])


def reverse_update_images(apps, schema_editor):
    # No-op safe reverse
    pass


class Migration(migrations.Migration):
    dependencies = [
        ('api', '0004_productimage_and_seed_images'),
    ]

    operations = [
        migrations.RunPython(update_images, reverse_code=reverse_update_images),
    ]


