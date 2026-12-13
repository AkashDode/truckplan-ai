output "jenkins_security_group_id" {
  description = "Jenkins EC2 security group ID"
  value       = aws_security_group.jenkins.id
}

output "tomcat_security_group_id" {
  description = "Tomcat EC2 security group ID"
  value       = aws_security_group.tomcat.id
}

output "rds_security_group_id" {
  description = "RDS MySQL security group ID"
  value       = aws_security_group.rds.id
}
