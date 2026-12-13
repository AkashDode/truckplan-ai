locals {
  common_name = "${var.project_name}-${var.environment}"
}

# Jenkins security group
resource "aws_security_group" "jenkins" {
  name        = "${local.common_name}-jenkins-sg"
  description = "Security group for Jenkins CI server"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${local.common_name}-jenkins-sg"
  })
}

# Tomcat security group
resource "aws_security_group" "tomcat" {
  name        = "${local.common_name}-tomcat-sg"
  description = "Security group for Tomcat application server"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${local.common_name}-tomcat-sg"
  })
}

# RDS security group
resource "aws_security_group" "rds" {
  name        = "${local.common_name}-rds-sg"
  description = "Security group for private MySQL RDS"
  vpc_id      = var.vpc_id

  tags = merge(var.tags, {
    Name = "${local.common_name}-rds-sg"
  })
}

# Jenkins -> Tomcat deployment traffic
resource "aws_security_group_rule" "jenkins_to_tomcat" {
  type                     = "ingress"
  description              = "Allow Jenkins to deploy WAR to Tomcat"
  from_port                = 8080
  to_port                  = 8080
  protocol                 = "tcp"
  security_group_id        = aws_security_group.tomcat.id
  source_security_group_id = aws_security_group.jenkins.id
}

# Tomcat -> RDS MySQL traffic
resource "aws_security_group_rule" "tomcat_to_rds" {
  type                     = "ingress"
  description              = "Allow Tomcat to connect to MySQL"
  from_port                = 3306
  to_port                  = 3306
  protocol                 = "tcp"
  security_group_id        = aws_security_group.rds.id
  source_security_group_id = aws_security_group.tomcat.id
}

# Outbound access for package installation, AWS APIs and application connections
resource "aws_security_group_rule" "jenkins_egress" {
  type              = "egress"
  description       = "Allow outbound traffic"
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  security_group_id = aws_security_group.jenkins.id
  cidr_blocks       = ["0.0.0.0/0"]
}

resource "aws_security_group_rule" "tomcat_egress" {
  type              = "egress"
  description       = "Allow outbound traffic"
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  security_group_id = aws_security_group.tomcat.id
  cidr_blocks       = ["0.0.0.0/0"]
}

resource "aws_security_group_rule" "rds_egress" {
  type              = "egress"
  description       = "Allow outbound traffic"
  from_port         = 0
  to_port           = 0
  protocol          = "-1"
  security_group_id = aws_security_group.rds.id
  cidr_blocks       = ["0.0.0.0/0"]
}
