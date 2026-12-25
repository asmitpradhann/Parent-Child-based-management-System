from django.db import models

#Parent Model
class Department(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=100)

    def __str__(self):
        return self.name


#Child Model
class Employee(models.Model):
    department=models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name="employees"
    )

    name = models.CharField(max_length=100)
    email = models.EmailField()
    position = models.CharField(max_length=100)

    def __str__(self):
        return self.name



