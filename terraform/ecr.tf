resource "aws_ecr_repository" "employee_app" {
  name                 = "employee-management-system"
  image_tag_mutability = "MUTABLE"
  force_delete         = true

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name = "employee-management-system"
  }
}
