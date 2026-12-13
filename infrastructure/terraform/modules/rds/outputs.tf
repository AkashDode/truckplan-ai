output "db_instance_id" {
  value = aws_db_instance.main.id
}

output "db_endpoint" {
  description = "Private MySQL endpoint"
  value       = aws_db_instance.main.address
}

output "db_port" {
  value = aws_db_instance.main.port
}

output "db_name" {
  value = aws_db_instance.main.db_name
}

output "db_secret_arn" {
  description = "Secrets Manager ARN containing RDS master credentials"
  value       = aws_db_instance.main.master_user_secret[0].secret_arn
}
