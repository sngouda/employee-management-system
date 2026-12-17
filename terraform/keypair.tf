resource "aws_key_pair" "employee_key" {
  key_name   = "employee-management-key"
  public_key = file(pathexpand("~/.ssh/employee-management-key.pub"))

  tags = {
    Name = "employee-management-key"
  }
}
