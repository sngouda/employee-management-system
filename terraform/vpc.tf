resource "aws_vpc" "employee_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "employee-management-vpc"
  }

}

resource "aws_subnet" "employee_public_subnet" {
  vpc_id                  = aws_vpc.employee_vpc.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "ap-south-1a"
  map_public_ip_on_launch = true

  tags = {
    Name = "employee-management-public-subnet"
  }
}

resource "aws_internet_gateway" "employee_igw" {
  vpc_id = aws_vpc.employee_vpc.id

  tags = {
    Name = "employee-management-igw"
  }
}

resource "aws_route_table" "employee_public_rt" {
  vpc_id = aws_vpc.employee_vpc.id

  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.employee_igw.id
  }

  tags = {
    Name = "employee-management-public-rt"
  }
}

resource "aws_route_table_association" "employee_public_rta" {
  subnet_id      = aws_subnet.employee_public_subnet.id
  route_table_id = aws_route_table.employee_public_rt.id
}
