locals {
  common_name = "${var.project_name}-${var.environment}"
}

# Private subnet group across two Availability Zones
resource "aws_db_subnet_group" "main" {
  name       = "${local.common_name}-db-subnet-group"
  subnet_ids = var.private_subnet_ids

  tags = merge(var.tags, {
    Name = "${local.common_name}-db-subnet-group"
  })
}

# MySQL RDS instance
resource "aws_db_instance" "main" {
  identifier = "${local.common_name}-db"

  engine         = "mysql"
  engine_version = "8.0"

  instance_class = "db.t3.micro"

  allocated_storage     = 20
  max_allocated_storage = 50
  storage_type          = "gp3"
  storage_encrypted     = true

  db_name  = var.db_name
  username = var.db_username

  manage_master_user_password = true

  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [var.rds_security_group_id]

  publicly_accessible = false
  multi_az            = false

  backup_retention_period    = 1
  auto_minor_version_upgrade = true

  deletion_protection       = true
  skip_final_snapshot       = false
  final_snapshot_identifier = "${local.common_name}-final-snapshot"

  apply_immediately = false

  tags = merge(var.tags, {
    Name = "${local.common_name}-db"
    Role = "Application-Database"
  })
}
