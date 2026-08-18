import json
from django.core.management.base import BaseCommand
from portfolio.models import Profile, Skill, Experience, Project, Certification, Education

class Command(BaseCommand):
    help = 'Seeds the database with portfolio data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')
        
        # Clear existing data
        Profile.objects.all().delete()
        Skill.objects.all().delete()
        Experience.objects.all().delete()
        Project.objects.all().delete()
        Certification.objects.all().delete()
        Education.objects.all().delete()

        # Seed Profile
        Profile.objects.create(
            name='Niranjit Ranjan Sarma',
            title='B.E in Data Science',
            subtitle='Building intelligent web applications',
            bio="I’m a passionate Data Science Engineering graduate (BE, 2026) from Impact College of Engineering and Applied Sciences, Bangalore, with a strong curiosity for learning and exploring new things. I enjoy developing new skills, taking on challenges, and finding creative ways to solve problems. I’m adaptable, comfortable working with different people, and always willing to step outside my comfort zone to learn something new. I believe that continuous learning, teamwork, and a positive mindset are the key to personal and professional growth. Every project I work on is an opportunity to learn, improve, and turn ideas into something meaningful.",
            email='niranjitsarma1@gmail.com',
            phone='+91 8014018369',
            location='Bangalore',
            website='niranjitsarma1.com',
            github_url='https://github.com/niranjitsarma1-hub',
            linkedin_url='https://linkedin.com/in/niranjit-sarma'
        )

        # Seed Skills
        skills = [
            {'name': 'Python', 'category': 'Programming', 'description': 'Python programming with practical project experience', 'proficiency_label': 'Core Skill', 'icon_name': 'code-2', 'order': 1},
            {'name': 'HTML', 'category': 'Frontend', 'description': 'Creating structured and semantic web pages', 'proficiency_label': 'Core Skill', 'icon_name': 'file-code', 'order': 2},
            {'name': 'CSS', 'category': 'Frontend', 'description': 'Designing responsive and visually appealing layouts', 'proficiency_label': 'Core Skill', 'icon_name': 'paintbrush', 'order': 3},
            {'name': 'JavaScript', 'category': 'Frontend', 'description': 'Adding interactivity and dynamic behavior to web apps', 'proficiency_label': 'Core Skill', 'icon_name': 'braces', 'order': 4},
            {'name': 'MySQL', 'category': 'Database', 'description': 'Relational database design queries and management', 'proficiency_label': 'Core Skill', 'icon_name': 'database', 'order': 6}
        ]
        for skill in skills:
            Skill.objects.create(**skill)

        # Seed Experience
        Experience.objects.create(
            company='Dhee Coding Lab',
            position='Intern',
            program='Python Full Stack with Gen AI',
            year='2026',
            responsibilities=json.dumps([
                "Developed responsive web interfaces using HTML, CSS and JavaScript.",
                "Collaborated with team members to solve real-time issues along with improved communication skills.",
                "Improved debugging and analytical skills through project-based learning.",
                "Managed tasks effectively under strict deadlines."
            ]),
            order=1
        )

        # Seed Projects
        Project.objects.create(
            title='Food Recognition and Calorie Estimation Website',
            year='2026',
            description='A web application that recognizes food items from images and estimates calories, combining React.js frontend with Machine Learning models for intelligent food analysis.',
            problem='Manual calorie tracking is tedious and error-prone. Users need an intelligent way to estimate nutritional content from food images.',
            solution='Built a web application that uses image recognition ML models to identify food items and estimate their caloric content based on portion sizes and serving units.',
            features=json.dumps(["Food image recognition", "Calorie estimation", "Portion-size consideration", "Serving-unit consideration", "Responsive interface"]),
            technologies=json.dumps(["React.js", "Machine Learning", "Image Recognition"]),
            github_url='#',
            live_url='#',
            is_featured=True,
            order=1
        )
        
        Project.objects.create(
            title='Car Rental Reservation System',
            year='2025',
            description='A full-stack car rental reservation system featuring comprehensive database management, user authentication, and a responsive interface for managing vehicles, customers, and bookings.',
            problem='Car rental businesses need an efficient system to manage their fleet, customers, and reservations with proper access controls.',
            solution='Designed and implemented a relational database-driven system with role-based access control, search and filtering capabilities, and booking history management.',
            features=json.dumps(["Car management", "Customer management", "Reservation management", "Search & Filtering", "Booking history", "Authentication", "Role-based access", "Responsive UI"]),
            technologies=json.dumps(["Python", "MySQL", "HTML", "CSS", "JavaScript"]),
            github_url='#',
            live_url='#',
            is_featured=False,
            order=2
        )

        # Seed Certifications
        certs = [
            {'name': 'Python Full Stack with Gen AI', 'organization': 'Dhee Coding Lab', 'year': '2026', 'certificate_url': '#', 'order': 1},
            {'name': 'Tableau for Beginners', 'organization': 'Data Science Foundation / Great Learning', 'year': '2024', 'certificate_url': '#', 'order': 3},
            {'name': 'Python Programming with Application Projects & Solutions', 'organization': 'INDOSKILLS', 'year': '2023', 'certificate_url': '#', 'order': 4}
        ]
        for cert in certs:
            Certification.objects.create(**cert)

        # Seed Education
        edus = [
            {'degree': 'Bachelor of Engineering in Data Science', 'institution': 'Impact College of Engineering and Applied Sciences', 'location': 'Bangalore Karnataka', 'grade': '7.3', 'grade_type': 'CGPA', 'year_of_passing': '2026', 'order': 1},
            {'degree': 'Higher Secondary', 'institution': 'Bir Bikram Institutions', 'location': 'Dharmanagar Tripura', 'grade': '68%', 'grade_type': 'Percentage', 'year_of_passing': '2022', 'order': 2}
        ]
        for edu in edus:
            Education.objects.create(**edu)

        self.stdout.write(self.style.SUCCESS('Successfully seeded database!'))
