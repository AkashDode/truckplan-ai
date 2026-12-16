
variable "project_name" {
  type = string
}

variable "environment" {
  type = string
}

variable "vpc_id" {
  description = "VPC where security groups will be created"
  type        = string
}

variable "admin_cidr" {
  description = "Public IP CIDR allowed to SSH into EC2 instances"
  type        = string
}

variable "tags" {
  type    = map(string)
  default = {}
}
