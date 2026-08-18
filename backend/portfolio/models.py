from django.db import models

class Profile(models.Model):
    name = models.CharField(max_length=200)
    title = models.CharField(max_length=300)
    subtitle = models.CharField(max_length=500, blank=True)
    bio = models.TextField()
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=200, blank=True)
    website = models.CharField(max_length=200, blank=True)
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)

    def __str__(self):
        return self.name

class Skill(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    proficiency_label = models.CharField(max_length=50, default='Core Skill')
    icon_name = models.CharField(max_length=50, blank=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['category', 'order']

    def __str__(self):
        return self.name

class Experience(models.Model):
    company = models.CharField(max_length=200)
    position = models.CharField(max_length=200)
    program = models.CharField(max_length=300, blank=True)
    year = models.CharField(max_length=20)
    responsibilities = models.TextField(help_text='JSON array of strings')
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.company} - {self.position}"

class Project(models.Model):
    title = models.CharField(max_length=300)
    year = models.CharField(max_length=10)
    description = models.TextField()
    problem = models.TextField(blank=True)
    solution = models.TextField(blank=True)
    features = models.TextField(help_text='JSON array of strings')
    technologies = models.TextField(help_text='JSON array of strings')
    github_url = models.URLField(blank=True, default='#')
    live_url = models.URLField(blank=True, default='#')
    image_url = models.CharField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=False)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class Certification(models.Model):
    name = models.CharField(max_length=300)
    organization = models.CharField(max_length=200)
    year = models.CharField(max_length=10)
    certificate_url = models.URLField(blank=True, default='#')
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name

class Education(models.Model):
    degree = models.CharField(max_length=300)
    institution = models.CharField(max_length=300)
    location = models.CharField(max_length=200)
    grade = models.CharField(max_length=20)
    grade_type = models.CharField(max_length=20)
    year_of_passing = models.CharField(max_length=10)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.degree} - {self.institution}"

class ContactMessage(models.Model):
    name = models.CharField(max_length=200)
    email = models.EmailField()
    subject = models.CharField(max_length=300)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.subject}"
