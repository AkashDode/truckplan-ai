
locals {
  common_tags = {
    Project     = "TruckPlan AI"
    Environment = var.environment
    ManagedBy   = "Terraform"
  }
}

# Networking Module
module "networking" {
  source = "./modules/networking"

  project_name         = var.project_name
  environment          = var.environment
  vpc_cidr             = var.vpc_cidr
  availability_zones   = var.availability_zones
  public_subnet_cidrs  = var.public_subnet_cidrs
  private_subnet_cidrs = var.private_subnet_cidrs

  tags = local.common_tags
}

# Security Module
module "security" {
  source = "./modules/security"

  project_name = var.project_name
  environment  = var.environment
  vpc_id       = module.networking.vpc_id
  admin_cidr   = var.admin_cidr

  tags = local.common_tags
}

# EC2 Module
module "ec2" {
  source = "./modules/ec2"

  project_name          = var.project_name
  environment           = var.environment
  key_name              = var.key_name
  jenkins_instance_type = var.jenkins_instance_type
  tomcat_instance_type  = var.tomcat_instance_type

  public_subnet_ids         = module.networking.public_subnet_ids
  jenkins_security_group_id = module.security.jenkins_security_group_id
  tomcat_security_group_id  = module.security.tomcat_security_group_id

  tags = local.common_tags
}

# RDS Module
module "rds" {
  source = "./modules/rds"

  project_name = var.project_name
  environment  = var.environment

  private_subnet_ids    = module.networking.private_subnet_ids
  rds_security_group_id = module.security.rds_security_group_id

  db_name     = var.db_name
  db_username = var.db_username

  tags = local.common_tags
}
