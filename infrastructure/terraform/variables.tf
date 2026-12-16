
variable "aws_region" {
  description = "AWS region"
  type        = string
}

variable "project_name" {
  type    = string
  default = "truckplan-ai"
}

variable "environment" {
  type    = string
  default = "dev"
}

variable "availability_zones" {
  type = list(string)

  validation {
    condition     = length(var.availability_zones) == 2
    error_message = "Exactly two Availability Zones are required."
  }
}

variable "vpc_cidr" {
  type    = string
  default = "10.20.0.0/16"
}

variable "public_subnet_cidrs" {
  type    = list(string)
  default = ["10.20.1.0/24", "10.20.2.0/24"]
}

variable "private_subnet_cidrs" {
  type    = list(string)
  default = ["10.20.11.0/24", "10.20.12.0/24"]
}

variable "key_name" {
  type = string
}

variable "jenkins_instance_type" {
  type    = string
  default = "c7i-flex.large"
}

variable "tomcat_instance_type" {
  type    = string
  default = "c7i-flex.large"
}

variable "db_name" {
  description = "TruckPlan application database name"
  type        = string
  default     = "truckplan"
}

variable "db_username" {
  description = "RDS master username"
  type        = string
  default     = "truckplanadmin"
}

variable "admin_cidr" {
  description = "Public IP CIDR allowed to SSH into EC2 instances"
  type        = string
}
