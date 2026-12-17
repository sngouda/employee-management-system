output "ec2_public_ip" {
  description = "Public IP of Employee Management EC2"
  value       = aws_instance.employee_server.public_ip
}

output "ec2_public_dns" {
  description = "Public DNS of Employee Management EC2"
  value       = aws_instance.employee_server.public_dns
}

output "ecr_repository_url" {
  description = "ECR repository URL"
  value       = aws_ecr_repository.employee_app.repository_url
}
