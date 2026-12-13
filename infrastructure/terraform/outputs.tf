output "vpc_id" {
  value = module.networking.vpc_id
}

output "public_subnet_ids" {
  value = module.networking.public_subnet_ids
}

output "private_subnet_ids" {
  value = module.networking.private_subnet_ids
}

output "jenkins_security_group_id" {
  value = module.security.jenkins_security_group_id
}

output "tomcat_security_group_id" {
  value = module.security.tomcat_security_group_id
}

output "rds_security_group_id" {
  value = module.security.rds_security_group_id
}

output "jenkins_instance_id" {
  value = module.ec2.jenkins_instance_id
}

output "jenkins_public_ip" {
  value = module.ec2.jenkins_public_ip
}

output "jenkins_private_ip" {
  value = module.ec2.jenkins_private_ip
}

output "tomcat_instance_id" {
  value = module.ec2.tomcat_instance_id
}

output "tomcat_public_ip" {
  value = module.ec2.tomcat_public_ip
}

output "tomcat_private_ip" {
  value = module.ec2.tomcat_private_ip
}

output "amazon_linux_ami_id" {
  value = module.ec2.amazon_linux_ami_id
}

output "rds_endpoint" {
  value = module.rds.db_endpoint
}

output "rds_port" {
  value = module.rds.db_port
}

output "rds_database_name" {
  value = module.rds.db_name
}

output "rds_credentials_secret_arn" {
  value     = module.rds.db_secret_arn
  sensitive = true
}
