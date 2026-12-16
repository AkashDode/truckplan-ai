locals {
  common_name = "${var.project_name}-${var.environment}"
}

# Jenkins Security Group
resource "aws_security_group" "jenkins" {
  name        = "${local.common_name}-jenkins-sg"
  description = "Security group for Jenkins CI server"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${local.common_name}-jenkins-sg"
  })
}

# Tomcat Security Group
resource "aws_security_group" "tomcat" {
  name        = "${local.common_name}-tomcat-sg"
  description = "Security group for Tomcat application server"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${local.common_name}-tomcat-sg"
  })
}

# RDS Security Group
resource "aws_security_group" "rds" {
  name        = "${local.common_name}-rds-sg"
  description = "Security group for private MySQL RDS"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${local.common_name}-rds-sg"
  })
}

# Admin PC -> Jenkins SSH (Port 22)
resource "aws_security_group_rule" "jenkins_ssh" {
  type              = "ingress"
  description       = "Allow SSH from admin public IP"
  from_port         = 22
  to_port           = 22
  protocol          = "tcp"
  security_group_id = aws_security_group.jenkins.id
  cidr_blocks       = [var.admin_cidr]
}

# Admin PC -> Jenkins Web UI (Port 8080)
resource "aws_security_group_rule" "jenkins_http_admin" {
  type              = "ingress"
  description       = "Allow Jenkins Web UI from admin public IP"
  from_port         = 8080
  to_port           = 8080
  protocol          = "tcp"
  security_group_id = aws_security_group.jenkins.id
  cidr_blocks       = [var.admin_cidr]
}


# Admin PC -> Tomcat SSH (Port 22)
resource "aws_security_group_rule" "tomcat_ssh" {
  type              = "ingress"
  description       = "Allow SSH from admin public IP"
  from_port         = 22
  to_port           = 22
  protocol          = "tcp"
  security_group_id = aws_security_group.tomcat.id
  cidr_blocks       = [var.admin_cidr]
}


# Admin PC -> Tomcat HTTP access (Port 8080)
resource "aws_security_group_rule" "tomcat_http_admin" {
  type              = "ingress"
  description       = "Allow Tomcat HTTP access from admin public IP"
  from_port         = 8080
  to_port           = 8080
  protocol          = "tcp"
  security_group_id = aws_security_group.tomcat.id
  cidr_blocks       = [var.admin_cidr]
}


# Jenkins -> Tomcat Deployment Traffic (Port 8080)
resource "aws_security_group_rule" "jenkins_to_tomcat" {
  type                     = "ingress"
  description              = "Allow Jenkins to deploy WAR to Tomcat"
  from_port                = 8080
  to_port                  = 8080
  protocol                 = "tcp"
  security_group_id        = aws_security_group.tomcat.id
  source_security_group_id = aws_security_group.jenkins.id
}

# Tomcat -> RDS MySQL Traffic (Port 3306)
resource "aws_security_group_rule" "tomcat_to_rds" {
  type                     = "ingress"
  description              = "Allow Tomcat to connect to MySQL"
  from_port                = 3306
  to_port                  = 3306
  protocol                 = "tcp"
  security_group_id        = aws_security_group.rds.id
  source_security_group_id = aws_security_group.tomcat.id
}

# Jenkins Outbound Traffic
resource "aws_security_group_rule" "jenkins_egress" {
  type              = "egress"
  description       = "Allow outbound traffic"
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  security_group_id = aws_security_group.jenkins.id
  cidr_blocks       = ["0.0.0.0/0"]
}

# Tomcat Outbound Traffic
resource "aws_security_group_rule" "tomcat_egress" {
  type              = "egress"
  description       = "Allow outbound traffic"
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  security_group_id = aws_security_group.tomcat.id
  cidr_blocks       = ["0.0.0.0/0"]
}

# RDS Outbound Traffic
resource "aws_security_group_rule" "rds_egress" {
  type              = "egress"
  description       = "Allow outbound traffic"
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  security_group_id = aws_security_group.rds.id
  cidr_blocks       = ["0.0.0.0/0"]
}
