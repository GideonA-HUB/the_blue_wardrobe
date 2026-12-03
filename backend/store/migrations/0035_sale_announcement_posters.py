from django.db import migrations, models
import django.db.models.deletion


def copy_legacy_poster(apps, schema_editor):
    SaleAnnouncement = apps.get_model('store', 'SaleAnnouncement')
    SaleAnnouncementPoster = apps.get_model('store', 'SaleAnnouncementPoster')
    for ann in SaleAnnouncement.objects.exclude(poster_image='').exclude(poster_image__isnull=True):
        if ann.posters.exists():
            continue
        SaleAnnouncementPoster.objects.create(
            announcement=ann,
            image=ann.poster_image,
            alt_text=ann.title or '',
            sort_order=0,
            is_active=True,
        )


class Migration(migrations.Migration):

    dependencies = [
        ('store', '0034_sale_announcement'),
    ]

    operations = [
        migrations.CreateModel(
            name='SaleAnnouncementPoster',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('image', models.ImageField(upload_to='announcements/posters/')),
                ('alt_text', models.CharField(blank=True, max_length=255)),
                ('sort_order', models.PositiveIntegerField(default=0)),
                ('is_active', models.BooleanField(default=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('announcement', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='posters', to='store.saleannouncement')),
            ],
            options={
                'verbose_name': 'Sale announcement poster',
                'verbose_name_plural': 'Sale announcement posters',
                'ordering': ['sort_order', 'id'],
            },
        ),
        migrations.AlterField(
            model_name='saleannouncement',
            name='poster_image',
            field=models.ImageField(
                blank=True,
                help_text='Legacy single poster (prefer Poster images below). Kept for older data.',
                null=True,
                upload_to='announcements/',
            ),
        ),
        migrations.AlterField(
            model_name='saleannouncement',
            name='end_date',
            field=models.DateField(
                blank=True,
                help_text='Sale end date — banner hides after this day (leave blank to keep showing)',
                null=True,
            ),
        ),
        migrations.AlterField(
            model_name='saleannouncement',
            name='start_date',
            field=models.DateField(
                blank=True,
                help_text='Sale start date (schedule only — banner still shows before this date if Active)',
                null=True,
            ),
        ),
        migrations.RunPython(copy_legacy_poster, migrations.RunPython.noop),
    ]
