resource "aws_security_group" "employee_sg" {
  name        = "employee-management-sg"
  description = "Security group for Employee Management EC2"
  vpc_id      = aws_vpc.employee_vpc.id

  ingress {
    description = "SSH access"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["103.5.135.50/32"]
  }

  ingress {
    description = "Employee Management application"
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "employee-management-sg"
  }
}
