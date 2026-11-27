from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('store', '0033_curated_edit_combined_section'),
    ]

    operations = [
        migrations.CreateModel(
            name='SaleAnnouncement',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('title', models.CharField(max_length=255)),
                ('badge_text', models.CharField(blank=True, help_text='Short pill label, e.g. PREORDER SALE', max_length=80)),
                ('headline', models.CharField(blank=True, max_length=255)),
                ('offer_website', models.CharField(blank=True, help_text='e.g. 25% OFF WEBSITE ORDERS', max_length=120)),
                ('offer_whatsapp', models.CharField(blank=True, help_text='e.g. 20% OFF WHATSAPP ORDERS', max_length=120)),
                ('offer_extra', models.CharField(blank=True, help_text='e.g. FREE ACCESSORY', max_length=120)),
                ('marquee_text', models.TextField(help_text='Continuous scrolling announcement text shown on the homepage banner.')),
                ('megaphone_image', models.ImageField(blank=True, help_text='Optional megaphone / shout graphic (left side on desktop).', null=True, upload_to='announcements/')),
                ('poster_image', models.ImageField(blank=True, help_text='Optional sale poster graphic (right side / mobile).', null=True, upload_to='announcements/')),
                ('cta_label', models.CharField(blank=True, default='Shop the Sale', max_length=80)),
                ('cta_url', models.CharField(blank=True, default='/designs', help_text='Internal path (/designs) or full URL', max_length=255)),
                ('is_active', models.BooleanField(default=True)),
                ('order', models.PositiveIntegerField(default=0, help_text='Lower numbers appear first when several are active.')),
                ('start_date', models.DateField(blank=True, help_text='Sale start date (optional — leave blank for no start limit)', null=True)),
                ('end_date', models.DateField(blank=True, help_text='Sale end date (optional — leave blank for no end limit)', null=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
            options={
                'verbose_name': 'Sale announcement',
                'verbose_name_plural': 'Sale announcements',
                'ordering': ['order', '-updated_at', '-id'],
            },
        ),
    ]
