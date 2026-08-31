from django.db import migrations, models


def feature_active_preorders(apps, schema_editor):
    """
    Preorders that were shown in Atelier Reserve should also appear in
    The Curated Edit after the homepage sections are merged.
    """
    Design = apps.get_model('store', 'Design')
    Design.objects.filter(is_preorder=True).update(is_featured=True)


class Migration(migrations.Migration):

    dependencies = [
        ('store', '0032_design_is_featured'),
    ]

    operations = [
        migrations.AlterField(
            model_name='design',
            name='is_featured',
            field=models.BooleanField(
                default=False,
                help_text='Show this dress in The Curated Edit section on the homepage',
            ),
        ),
        migrations.RunPython(feature_active_preorders, migrations.RunPython.noop),
    ]
