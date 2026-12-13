variable "project_name" {
  type = string
}

variable "environment" {
  type = string
}

variable "key_name" {
  description = "Existing AWS EC2 key pair name"
  type        = string
}

variable "jenkins_instance_type" {
  type = string
}

variable "tomcat_instance_type" {
  type = string
}

variable "public_subnet_ids" {
  type = list(string)
}

variable "jenkins_security_group_id" {
  type = string
}

variable "tomcat_security_group_id" {
  type = string
}

variable "tags" {
  type    = map(string)
  default = {}
}
