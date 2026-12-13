output "jenkins_instance_id" {
  value = aws_instance.jenkins.id
}

output "jenkins_public_ip" {
  value = aws_instance.jenkins.public_ip
}

output "jenkins_private_ip" {
  value = aws_instance.jenkins.private_ip
}

output "tomcat_instance_id" {
  value = aws_instance.tomcat.id
}

output "tomcat_public_ip" {
  value = aws_instance.tomcat.public_ip
}

output "tomcat_private_ip" {
  value = aws_instance.tomcat.private_ip
}

output "amazon_linux_ami_id" {
  value = data.aws_ami.amazon_linux.id
}
