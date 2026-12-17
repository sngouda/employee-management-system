data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd-gp3/ubuntu-noble-24.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

resource "aws_instance" "employee_server" {
  ami                         = data.aws_ami.ubuntu.id
  instance_type               = "t3.small"
  subnet_id                   = aws_subnet.employee_public_subnet.id
  vpc_security_group_ids      = [aws_security_group.employee_sg.id]
  key_name                    = aws_key_pair.employee_key.key_name
  associate_public_ip_address = true
  iam_instance_profile        = aws_iam_instance_profile.employee_profile.name


  root_block_device {
    volume_size = 20
    volume_type = "gp3"
  }

  tags = {
    Name = "employee-management-server"
  }
}
