-- MySQL dump 10.13  Distrib 8.0.46, for Linux (x86_64)
--
-- Host: localhost    Database: truckplan
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `audit_logs`
--

DROP TABLE IF EXISTS `audit_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `audit_logs` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  `entity_name` varchar(255) DEFAULT NULL,
  `action` varchar(50) DEFAULT NULL,
  `action_time` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `audit_logs`
--

LOCK TABLES `audit_logs` WRITE;
/*!40000 ALTER TABLE `audit_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `audit_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `companies`
--

DROP TABLE IF EXISTS `companies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `companies` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_name` varchar(255) NOT NULL,
  `contact_email` varchar(255) DEFAULT NULL,
  `contact_phone` varchar(50) DEFAULT NULL,
  `status` varchar(20) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `companies`
--

LOCK TABLES `companies` WRITE;
/*!40000 ALTER TABLE `companies` DISABLE KEYS */;
INSERT INTO `companies` VALUES (1,'sky','sky@zoho.com',NULL,'ACTIVE','2026-12-09 11:24:57','2026-12-09 11:24:57'),(2,'sky','sky@zoho.com',NULL,'ACTIVE','2026-12-09 11:25:10','2026-12-09 11:25:10'),(3,'sly','sky@zoho.com',NULL,'ACTIVE','2026-12-09 11:25:53','2026-12-09 11:25:53'),(4,'sky','sky@zoho.com',NULL,'ACTIVE','2026-12-09 11:48:25','2026-12-09 11:48:25'),(5,'sky','sky@zoho.com',NULL,'ACTIVE','2026-12-09 12:16:56','2026-12-09 12:16:56'),(6,'sky','sky@zoho.com',NULL,'ACTIVE','2026-12-09 12:20:33','2026-12-09 12:20:33'),(7,'sky','sky@zoho.com',NULL,'ACTIVE','2026-12-09 12:24:46','2026-12-09 12:24:46'),(8,'Logistics 2','akashdode@test.com',NULL,'ACTIVE','2026-12-09 12:31:48','2026-12-09 12:31:48');
/*!40000 ALTER TABLE `companies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `customers`
--

DROP TABLE IF EXISTS `customers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `customers` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `company_name` varchar(255) NOT NULL,
  `contact_person` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `address` varchar(1000) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `customers_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `customers`
--

LOCK TABLES `customers` WRITE;
/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
INSERT INTO `customers` VALUES (1,1,'sky','sky','sky@gmail.com','+1 525 256 2201',NULL,NULL,NULL,'2026-12-11 00:11:06','2026-12-11 00:11:06','4545');
/*!40000 ALTER TABLE `customers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `dispatches`
--

DROP TABLE IF EXISTS `dispatches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `dispatches` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `order_id` bigint NOT NULL,
  `truck_id` bigint DEFAULT NULL,
  `trailer_id` bigint DEFAULT NULL,
  `driver_id` bigint DEFAULT NULL,
  `dispatch_date` date DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `freight_rate` decimal(12,2) DEFAULT NULL,
  `planned_mileage` decimal(12,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  KEY `order_id` (`order_id`),
  KEY `truck_id` (`truck_id`),
  KEY `trailer_id` (`trailer_id`),
  KEY `driver_id` (`driver_id`),
  CONSTRAINT `dispatches_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `dispatches_ibfk_2` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `dispatches_ibfk_3` FOREIGN KEY (`truck_id`) REFERENCES `trucks` (`id`),
  CONSTRAINT `dispatches_ibfk_4` FOREIGN KEY (`trailer_id`) REFERENCES `trailers` (`id`),
  CONSTRAINT `dispatches_ibfk_5` FOREIGN KEY (`driver_id`) REFERENCES `drivers` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dispatches`
--

LOCK TABLES `dispatches` WRITE;
/*!40000 ALTER TABLE `dispatches` DISABLE KEYS */;
INSERT INTO `dispatches` VALUES (1,1,1,1,1,1,'2026-12-14','ASSIGNED',2000.00,1200.00,'2026-12-11 00:44:53'),(2,1,1,1,1,1,'2026-12-11','ASSIGNED',2500.00,512.00,'2026-12-11 00:46:25');
/*!40000 ALTER TABLE `dispatches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `documents`
--

DROP TABLE IF EXISTS `documents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `documents` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `document_name` varchar(255) DEFAULT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `file_path` varchar(1000) DEFAULT NULL,
  `document_type` varchar(100) DEFAULT NULL,
  `uploaded_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `documents_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `documents`
--

LOCK TABLES `documents` WRITE;
/*!40000 ALTER TABLE `documents` DISABLE KEYS */;
/*!40000 ALTER TABLE `documents` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `drivers`
--

DROP TABLE IF EXISTS `drivers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `drivers` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `license_number` varchar(100) DEFAULT NULL,
  `license_state` varchar(50) DEFAULT NULL,
  `license_expiry` date DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `drivers_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `drivers`
--

LOCK TABLES `drivers` WRITE;
/*!40000 ALTER TABLE `drivers` DISABLE KEYS */;
INSERT INTO `drivers` VALUES (1,1,'Michael','Anderson','+1-202-555-0101','michael.anderson@example.com','US-NY-CDL-1001','New York, USA','2028-06-15','AVAILABLE','2026-12-10 12:36:46'),(2,1,'James','Wilson','+1-202-555-0102','james.wilson@example.com','US-MI-CDL-1002','Michigan, USA','2027-09-20','ON_DUTY','2026-12-10 12:36:46'),(3,1,'Robert','Taylor','+1-202-555-0103','robert.taylor@example.com','US-WA-CDL-1003','Washington, USA','2029-01-12','AVAILABLE','2026-12-10 12:36:46'),(4,1,'David','Thomas','+1-202-555-0104','david.thomas@example.com','US-IL-CDL-1004','Illinois, USA','2028-11-30','ON_DUTY','2026-12-10 12:36:46'),(5,1,'William','Jackson','+1-202-555-0105','william.jackson@example.com','US-TX-CDL-1005','Texas, USA','2027-12-18','AVAILABLE','2026-12-10 12:36:46'),(6,1,'Christopher','White','+1-202-555-0106','christopher.white@example.com','US-OH-CDL-1006','Ohio, USA','2028-04-25','ON_LEAVE','2026-12-10 12:36:46'),(7,1,'Daniel','Harris','+1-202-555-0107','daniel.harris@example.com','US-PA-CDL-1007','Pennsylvania, USA','2029-03-10','AVAILABLE','2026-12-10 12:36:46'),(8,1,'Matthew','Martin','+1-202-555-0108','matthew.martin@example.com','US-MN-CDL-1008','Minnesota, USA','2027-08-14','ON_DUTY','2026-12-10 12:36:46'),(9,1,'Anthony','Garcia','+1-202-555-0109','anthony.garcia@example.com','US-CA-CDL-1009','California, USA','2028-10-05','INACTIVE','2026-12-10 12:36:46'),(10,1,'Joseph','Robinson','+1-202-555-0110','joseph.robinson@example.com','US-MA-CDL-1010','Massachusetts, USA','2029-05-22','AVAILABLE','2026-12-10 12:36:46'),(11,1,'Liam','Campbell','+1-416-555-0101','liam.campbell@example.com','CA-ON-CDL-2001','Ontario, Canada','2028-07-19','AVAILABLE','2026-12-10 12:36:46'),(12,1,'Noah','Mitchell','+1-416-555-0102','noah.mitchell@example.com','CA-QC-CDL-2002','Quebec, Canada','2027-10-24','ON_DUTY','2026-12-10 12:36:46'),(13,1,'Oliver','Carter','+1-416-555-0103','oliver.carter@example.com','CA-AB-CDL-2003','Alberta, Canada','2029-02-16','AVAILABLE','2026-12-10 12:36:46'),(14,1,'Elijah','Phillips','+1-416-555-0104','elijah.phillips@example.com','CA-BC-CDL-2004','British Columbia, Canada','2028-12-08','ON_DUTY','2026-12-10 12:36:46'),(15,1,'Lucas','Evans','+1-416-555-0105','lucas.evans@example.com','CA-MB-CDL-2005','Manitoba, Canada','2027-11-11','AVAILABLE','2026-12-10 12:36:46'),(16,1,'Benjamin','Parker','+1-416-555-0106','benjamin.parker@example.com','CA-ON-CDL-2006','Ontario, Canada','2028-05-29','ON_LEAVE','2026-12-10 12:36:46'),(17,1,'Ethan','Edwards','+1-416-555-0107','ethan.edwards@example.com','CA-QC-CDL-2007','Quebec, Canada','2029-04-17','AVAILABLE','2026-12-10 12:36:46'),(18,1,'Alexander','Collins','+1-416-555-0108','alexander.collins@example.com','CA-AB-CDL-2008','Alberta, Canada','2027-07-23','ON_DUTY','2026-12-10 12:36:46'),(19,1,'Henry','Stewart','+1-416-555-0109','henry.stewart@example.com','CA-BC-CDL-2009','British Columbia, Canada','2028-09-14','ON_DUTY','2026-12-10 12:36:46'),(20,1,'Jack','Morris','+1-416-555-0110','jack.morris@example.com','CA-ON-CDL-2010','Ontario, Canada','2029-06-03','AVAILABLE','2026-12-10 12:36:46');
/*!40000 ALTER TABLE `drivers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `flyway_schema_history`
--

DROP TABLE IF EXISTS `flyway_schema_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `flyway_schema_history` (
  `installed_rank` int NOT NULL,
  `version` varchar(50) DEFAULT NULL,
  `description` varchar(200) NOT NULL,
  `type` varchar(20) NOT NULL,
  `script` varchar(1000) NOT NULL,
  `checksum` int DEFAULT NULL,
  `installed_by` varchar(100) NOT NULL,
  `installed_on` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `execution_time` int NOT NULL,
  `success` tinyint(1) NOT NULL,
  PRIMARY KEY (`installed_rank`),
  KEY `flyway_schema_history_s_idx` (`success`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `flyway_schema_history`
--

LOCK TABLES `flyway_schema_history` WRITE;
/*!40000 ALTER TABLE `flyway_schema_history` DISABLE KEYS */;
INSERT INTO `flyway_schema_history` VALUES (1,'1','initial schema','SQL','V1__initial_schema.sql',1434813338,'truckplan','2026-12-08 12:35:09',586,1),(2,'2','seed roles','SQL','V2__seed_roles.sql',303180629,'truckplan','2026-12-08 12:35:10',22,1),(3,'3','add customer address','SQL','V3__add_customer_address.sql',484577296,'truckplan','2026-12-10 11:10:48',218,1);
/*!40000 ALTER TABLE `flyway_schema_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `message` text,
  `notification_type` varchar(50) DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `customer_id` bigint NOT NULL,
  `order_number` varchar(50) NOT NULL,
  `status` varchar(50) NOT NULL,
  `commodity` varchar(255) DEFAULT NULL,
  `freight_weight` decimal(12,2) DEFAULT NULL,
  `quantity` int DEFAULT NULL,
  `freight_rate` decimal(12,2) DEFAULT NULL,
  `pickup_date` date DEFAULT NULL,
  `delivery_date` date DEFAULT NULL,
  `special_instructions` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_number` (`order_number`),
  KEY `company_id` (`company_id`),
  KEY `customer_id` (`customer_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,1,1,'ORD-754FEF9F','PENDING','Electronicd',42000.00,20,2000.00,'2026-12-14','2026-12-16','DRY VAN','2026-12-11 00:12:11','2026-12-11 00:12:11');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (2,'COMPANY_ADMIN'),(3,'DISPATCHER'),(4,'DRIVER'),(5,'FLEET_MANAGER'),(1,'SUPER_ADMIN');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shipments`
--

DROP TABLE IF EXISTS `shipments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipments` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `order_id` bigint DEFAULT NULL,
  `dispatch_id` bigint DEFAULT NULL,
  `current_status` varchar(50) DEFAULT NULL,
  `estimated_delivery` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  KEY `order_id` (`order_id`),
  KEY `dispatch_id` (`dispatch_id`),
  CONSTRAINT `shipments_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `shipments_ibfk_2` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `shipments_ibfk_3` FOREIGN KEY (`dispatch_id`) REFERENCES `dispatches` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipments`
--

LOCK TABLES `shipments` WRITE;
/*!40000 ALTER TABLE `shipments` DISABLE KEYS */;
/*!40000 ALTER TABLE `shipments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tracking_events`
--

DROP TABLE IF EXISTS `tracking_events`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tracking_events` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `shipment_id` bigint NOT NULL,
  `event_type` varchar(100) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `event_time` timestamp NULL DEFAULT NULL,
  `remarks` text,
  PRIMARY KEY (`id`),
  KEY `shipment_id` (`shipment_id`),
  CONSTRAINT `tracking_events_ibfk_1` FOREIGN KEY (`shipment_id`) REFERENCES `shipments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tracking_events`
--

LOCK TABLES `tracking_events` WRITE;
/*!40000 ALTER TABLE `tracking_events` DISABLE KEYS */;
/*!40000 ALTER TABLE `tracking_events` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `trailers`
--

DROP TABLE IF EXISTS `trailers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `trailers` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `trailer_number` varchar(100) NOT NULL,
  `trailer_type` varchar(100) DEFAULT NULL,
  `vin` varchar(100) DEFAULT NULL,
  `capacity` decimal(10,2) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `trailers_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=65 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trailers`
--

LOCK TABLES `trailers` WRITE;
/*!40000 ALTER TABLE `trailers` DISABLE KEYS */;
INSERT INTO `trailers` VALUES (1,1,'TR-1001','DRY_VAN','TR-1001',53000.00,'AVAILABLE','2026-12-10 11:58:10'),(2,1,'TR-1002','DRY_VAN','TEST-TR-1002',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(3,1,'TR-1003','DRY_VAN','TEST-TR-1003',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(4,1,'TR-1004','DRY_VAN','TEST-TR-1004',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(5,1,'TR-1005','DRY_VAN','TEST-TR-1005',53000.00,'IN_USE','2026-12-10 12:19:34'),(6,1,'TR-1006','DRY_VAN','TEST-TR-1006',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(7,1,'TR-1007','DRY_VAN','TEST-TR-1007',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(8,1,'TR-1008','DRY_VAN','TEST-TR-1008',53000.00,'MAINTENANCE','2026-12-10 12:19:34'),(9,1,'TR-1009','DRY_VAN','TEST-TR-1009',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(10,1,'TR-1010','DRY_VAN','TEST-TR-1010',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(11,1,'TR-1011','DRY_VAN','TEST-TR-1011',53000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(12,1,'TR-1012','DRY_VAN','TEST-TR-1012',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(13,1,'TR-1013','DRY_VAN','TEST-TR-1013',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(14,1,'TR-1014','DRY_VAN','TEST-TR-1014',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(15,1,'TR-1015','DRY_VAN','TEST-TR-1015',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(16,1,'TR-1016','REEFER','TEST-TR-1016',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(17,1,'TR-1017','REEFER','TEST-TR-1017',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(18,1,'TR-1018','REEFER','TEST-TR-1018',44000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(19,1,'TR-1019','REEFER','TEST-TR-1019',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(20,1,'TR-1020','REEFER','TEST-TR-1020',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(21,1,'TR-1021','REEFER','TEST-TR-1021',44000.00,'MAINTENANCE','2026-12-10 12:19:34'),(22,1,'TR-1022','REEFER','TEST-TR-1022',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(23,1,'TR-1023','REEFER','TEST-TR-1023',44000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(24,1,'TR-1024','REEFER','TEST-TR-1024',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(25,1,'TR-1025','REEFER','TEST-TR-1025',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(26,1,'TR-1026','REEFER','TEST-TR-1026',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(27,1,'TR-1027','REEFER','TEST-TR-1027',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(28,1,'TR-1028','FLATBED','TEST-TR-1028',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(29,1,'TR-1029','FLATBED','TEST-TR-1029',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(30,1,'TR-1030','FLATBED','TEST-TR-1030',48000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(31,1,'TR-1031','FLATBED','TEST-TR-1031',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(32,1,'TR-1032','FLATBED','TEST-TR-1032',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(33,1,'TR-1033','FLATBED','TEST-TR-1033',48000.00,'MAINTENANCE','2026-12-10 12:19:34'),(34,1,'TR-1034','FLATBED','TEST-TR-1034',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(35,1,'TR-1035','FLATBED','TEST-TR-1035',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(36,1,'TR-1036','STEP_DECK','TEST-TR-1036',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(37,1,'TR-1037','STEP_DECK','TEST-TR-1037',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(38,1,'TR-1038','STEP_DECK','TEST-TR-1038',48000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(39,1,'TR-1039','STEP_DECK','TEST-TR-1039',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(40,1,'TR-1040','STEP_DECK','TEST-TR-1040',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(41,1,'TR-1041','TANKER','TEST-TR-1041',9000.00,'AVAILABLE','2026-12-10 12:19:34'),(42,1,'TR-1042','TANKER','TEST-TR-1042',9000.00,'AVAILABLE','2026-12-10 12:19:34'),(43,1,'TR-1043','TANKER','TEST-TR-1043',9000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(44,1,'TR-1044','TANKER','TEST-TR-1044',9000.00,'AVAILABLE','2026-12-10 12:19:34'),(45,1,'TR-1045','TANKER','TEST-TR-1045',9000.00,'MAINTENANCE','2026-12-10 12:19:34'),(46,1,'TR-1046','LOWBOY','TEST-TR-1046',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(47,1,'TR-1047','LOWBOY','TEST-TR-1047',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(48,1,'TR-1048','DRY_VAN','TEST-TR-1048',80000.00,'IN_USE','2026-12-10 12:19:34'),(49,1,'TR-1049','LOWBOY','TEST-TR-1049',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(50,1,'TR-1050','LOWBOY','TEST-TR-1050',80000.00,'AVAILABLE','2026-12-10 12:19:34');
/*!40000 ALTER TABLE `trailers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `trucks`
--

DROP TABLE IF EXISTS `trucks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `trucks` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `truck_number` varchar(100) NOT NULL,
  `vin` varchar(100) DEFAULT NULL,
  `make` varchar(100) DEFAULT NULL,
  `model` varchar(100) DEFAULT NULL,
  `manufacturing_year` int DEFAULT NULL,
  `license_plate` varchar(100) DEFAULT NULL,
  `current_mileage` bigint DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `company_id` (`company_id`),
  CONSTRAINT `trucks_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=62 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trucks`
--

LOCK TABLES `trucks` WRITE;
/*!40000 ALTER TABLE `trucks` DISABLE KEYS */;
INSERT INTO `trucks` VALUES (1,1,'TRK-1001','1HTMMMML1NH123451','International','LT625',2022,'ON-TRK-1001',185000,'AVAILABLE','2026-12-10 12:00:08'),(2,8,'TRK-1001','1HTMMMML1NH123451','International','LT625',2022,'ON-TRK-1001',185000,'AVAILABLE','2026-12-10 12:03:35'),(3,8,'TRK-1002','1FUJGLDR5NL123452','Freightliner','Cascadia',2022,'ON-TRK-1002',210500,'AVAILABLE','2026-12-10 12:03:35'),(4,8,'TRK-1003','1XKYD49X8NJ123453','Kenworth','T680',2021,'ON-TRK-1003',245000,'AVAILABLE','2026-12-10 12:03:35'),(5,8,'TRK-1004','4V4NC9EH5MN123454','Volvo','VNL 760',2021,'QC-TRK-1004',265000,'AVAILABLE','2026-12-10 12:03:35'),(6,8,'TRK-1005','3HSDZAPR7NN123455','International','LT',2022,'QC-TRK-1005',178000,'AVAILABLE','2026-12-10 12:03:35'),(7,8,'TRK-1006','1M1AN4GY8MM123456','Mack','Anthem',2021,'ON-TRK-1006',290000,'IN_TRANSIT','2026-12-10 12:03:35'),(8,8,'TRK-1007','1XKYDP9X5PJ123457','Kenworth','T680',2023,'NY-TRK-1007',95000,'IN_TRANSIT','2026-12-10 12:03:35'),(9,8,'TRK-1008','1FUJGLDR2PL123458','Freightliner','Cascadia',2023,'NY-TRK-1008',112000,'IN_TRANSIT','2026-12-10 12:03:35'),(10,8,'TRK-1009','4V4NC9EH8PN123459','Volvo','VNL 860',2023,'MI-TRK-1009',88000,'IN_TRANSIT','2026-12-10 12:03:35'),(11,8,'TRK-1010','1HTMMMML7PH123460','International','LT625',2023,'MI-TRK-1010',105000,'IN_TRANSIT','2026-12-10 12:03:35'),(12,8,'TRK-1011','1XKYD49X2RN123461','Kenworth','T680',2024,'TX-TRK-1011',45000,'AVAILABLE','2026-12-10 12:03:35'),(13,8,'TRK-1012','1FUJGLDR9RN123462','Freightliner','Cascadia',2024,'TX-TRK-1012',52000,'AVAILABLE','2026-12-10 12:03:35'),(14,8,'TRK-1013','3AKJHHDR6RS123463','Freightliner','Cascadia',2024,'CA-TRK-1013',38000,'AVAILABLE','2026-12-10 12:03:35'),(15,8,'TRK-1014','4V4NC9EH2RN123464','Volvo','VNL 760',2024,'CA-TRK-1014',41000,'MAINTENANCE','2026-12-10 12:03:35'),(16,8,'TRK-1015','1M1AN4GY5RN123465','Mack','Anthem',2024,'BC-TRK-1015',32000,'AVAILABLE','2026-12-10 12:03:35'),(17,8,'TRK-1001','1HTMMMML1NH123451','International','LT625',2022,'ON-TRK-1001',185000,'AVAILABLE','2026-12-10 12:04:42'),(18,8,'TRK-1002','1FUJGLDR5NL123452','Freightliner','Cascadia',2022,'ON-TRK-1002',210500,'AVAILABLE','2026-12-10 12:04:42'),(19,8,'TRK-1003','1XKYD49X8NJ123453','Kenworth','T680',2021,'ON-TRK-1003',245000,'AVAILABLE','2026-12-10 12:04:42'),(20,8,'TRK-1004','4V4NC9EH5MN123454','Volvo','VNL 760',2021,'QC-TRK-1004',265000,'AVAILABLE','2026-12-10 12:04:42'),(21,8,'TRK-1005','3HSDZAPR7NN123455','International','LT',2022,'QC-TRK-1005',178000,'AVAILABLE','2026-12-10 12:04:42'),(22,8,'TRK-1006','1M1AN4GY8MM123456','Mack','Anthem',2021,'ON-TRK-1006',290000,'IN_TRANSIT','2026-12-10 12:04:42'),(23,8,'TRK-1007','1XKYDP9X5PJ123457','Kenworth','T680',2023,'NY-TRK-1007',95000,'IN_TRANSIT','2026-12-10 12:04:42'),(24,8,'TRK-1008','1FUJGLDR2PL123458','Freightliner','Cascadia',2023,'NY-TRK-1008',112000,'IN_TRANSIT','2026-12-10 12:04:42'),(25,8,'TRK-1009','4V4NC9EH8PN123459','Volvo','VNL 860',2023,'MI-TRK-1009',88000,'IN_TRANSIT','2026-12-10 12:04:42'),(26,8,'TRK-1010','1HTMMMML7PH123460','International','LT625',2023,'MI-TRK-1010',105000,'IN_TRANSIT','2026-12-10 12:04:42'),(27,8,'TRK-1011','1XKYD49X2RN123461','Kenworth','T680',2024,'TX-TRK-1011',45000,'AVAILABLE','2026-12-10 12:04:42'),(28,8,'TRK-1012','1FUJGLDR9RN123462','Freightliner','Cascadia',2024,'TX-TRK-1012',52000,'AVAILABLE','2026-12-10 12:04:42'),(29,8,'TRK-1013','3AKJHHDR6RS123463','Freightliner','Cascadia',2024,'CA-TRK-1013',38000,'AVAILABLE','2026-12-10 12:04:42'),(30,8,'TRK-1014','4V4NC9EH2RN123464','Volvo','VNL 760',2024,'CA-TRK-1014',41000,'MAINTENANCE','2026-12-10 12:04:42'),(31,8,'TRK-1015','1M1AN4GY5RN123465','Mack','Anthem',2024,'BC-TRK-1015',32000,'AVAILABLE','2026-12-10 12:04:42'),(32,1,'TRK-1002','1FUJGLDR5NL123452','Freightliner','Cascadia',2022,'ON-TRK-1002',210500,'AVAILABLE','2026-12-10 12:16:00'),(33,1,'TRK-1003','1XKYD49X8NJ123453','Kenworth','T680',2021,'ON-TRK-1003',245000,'AVAILABLE','2026-12-10 12:16:00'),(34,1,'TRK-1004','4V4NC9EH5MN123454','Volvo','VNL 760',2021,'QC-TRK-1004',265000,'AVAILABLE','2026-12-10 12:16:00'),(35,1,'TRK-1005','3HSDZAPR7NN123455','International','LT',2022,'QC-TRK-1005',178000,'AVAILABLE','2026-12-10 12:16:00'),(36,1,'TRK-1006','1M1AN4GY8MM123456','Mack','Anthem',2021,'ON-TRK-1006',290000,'IN_TRANSIT','2026-12-10 12:16:00'),(37,1,'TRK-1007','1XKYDP9X5PJ123457','Kenworth','T680',2023,'NY-TRK-1007',95000,'IN_TRANSIT','2026-12-10 12:16:00'),(38,1,'TRK-1008','1FUJGLDR2PL123458','Freightliner','Cascadia',2023,'NY-TRK-1008',112000,'IN_TRANSIT','2026-12-10 12:16:00'),(39,1,'TRK-1009','4V4NC9EH8PN123459','Volvo','VNL 860',2023,'MI-TRK-1009',88000,'IN_TRANSIT','2026-12-10 12:16:00'),(40,1,'TRK-1010','1HTMMMML7PH123460','International','LT625',2023,'MI-TRK-1010',105000,'IN_TRANSIT','2026-12-10 12:16:00'),(41,1,'TRK-1011','1XKYD49X2RN123461','Kenworth','T680',2024,'TX-TRK-1011',45000,'AVAILABLE','2026-12-10 12:16:00'),(42,1,'TRK-1012','1FUJGLDR9RN123462','Freightliner','Cascadia',2024,'TX-TRK-1012',52000,'AVAILABLE','2026-12-10 12:16:00'),(43,1,'TRK-1013','3AKJHHDR6RS123463','Freightliner','Cascadia',2024,'CA-TRK-1013',38000,'AVAILABLE','2026-12-10 12:16:00'),(44,1,'TRK-1014','4V4NC9EH2RN123464','Volvo','VNL 760',2024,'CA-TRK-1014',41000,'MAINTENANCE','2026-12-10 12:16:00'),(45,1,'TRK-1015','1M1AN4GY5RN123465','Mack','Anthem',2024,'BC-TRK-1015',32000,'AVAILABLE','2026-12-10 12:16:00'),(47,1,'TRK-1016','1FTFW1E50PFA01016','Ford','F-150',2023,'ON-TRK-1016',85000,'AVAILABLE','2026-12-10 12:16:00'),(48,1,'TRK-1017','1FTFW1E50PFA01017','Ford','F-150',2022,'ON-TRK-1017',112000,'AVAILABLE','2026-12-10 12:16:00'),(49,1,'TRK-1018','1HTMMMML1NH123418','International','LT625',2023,'ON-TRK-1018',76000,'IN_TRANSIT','2026-12-10 12:16:00'),(50,1,'TRK-1019','1HTMMMML1NH123419','International','LT625',2021,'ON-TRK-1019',245000,'AVAILABLE','2026-12-10 12:16:00'),(51,1,'TRK-1020','1FUJGLDR5PL123420','Freightliner','Cascadia',2023,'ON-TRK-1020',68000,'AVAILABLE','2026-12-10 12:16:00'),(52,1,'TRK-1021','1FUJGLDR5PL123421','Freightliner','Cascadia',2022,'ON-TRK-1021',156000,'IN_TRANSIT','2026-12-10 12:16:00'),(53,1,'TRK-1022','1M1AN4GY5PM123422','Mack','Anthem',2023,'ON-TRK-1022',92000,'AVAILABLE','2026-12-10 12:16:00'),(54,1,'TRK-1023','1M1AN4GY5PM123423','Mack','Anthem',2021,'ON-TRK-1023',278000,'MAINTENANCE','2026-12-10 12:16:00'),(55,1,'TRK-1024','4V4NC9EH5PN123424','Volvo','VNL 760',2023,'ON-TRK-1024',54000,'AVAILABLE','2026-12-10 12:16:00'),(56,1,'TRK-1025','4V4NC9EH5PN123425','Volvo','VNL 760',2022,'ON-TRK-1025',138000,'IN_TRANSIT','2026-12-10 12:16:00'),(57,1,'TRK-1026','1XKYD49X5PJ123426','Kenworth','T680',2023,'ON-TRK-1026',72000,'AVAILABLE','2026-12-10 12:16:00'),(58,1,'TRK-1027','1XKYD49X5PJ123427','Kenworth','T680',2021,'ON-TRK-1027',310000,'AVAILABLE','2026-12-10 12:16:00'),(59,1,'TRK-1028','3HSDZAPR5PN123428','International','RH Series',2023,'ON-TRK-1028',61000,'IN_TRANSIT','2026-12-10 12:16:00'),(60,1,'TRK-1029','3HSDZAPR5PN123429','International','RH Series',2022,'ON-TRK-1029',145000,'AVAILABLE','2026-12-10 12:16:00'),(61,1,'TRK-1030','1XPBDP9X5PD123430','Peterbilt','579',2023,'ON-TRK-1030',49000,'AVAILABLE','2026-12-10 12:16:00');
/*!40000 ALTER TABLE `trucks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_roles`
--

DROP TABLE IF EXISTS `user_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_roles` (
  `user_id` bigint NOT NULL,
  `role_id` bigint NOT NULL,
  PRIMARY KEY (`user_id`,`role_id`),
  KEY `fk_user_roles_role` (`role_id`),
  CONSTRAINT `fk_user_roles_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  CONSTRAINT `fk_user_roles_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_roles`
--

LOCK TABLES `user_roles` WRITE;
/*!40000 ALTER TABLE `user_roles` DISABLE KEYS */;
INSERT INTO `user_roles` VALUES (1,2),(8,2);
/*!40000 ALTER TABLE `user_roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `company_id` bigint NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `enabled` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`),
  KEY `fk_users_company` (`company_id`),
  CONSTRAINT `fk_users_company` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,1,'sky','sky@zoho.com','$2a$10$gDgMxZ4l44AQ6ZqbyLgW8eIItZew2Qes0HncALkQ4qO9aIacVp4R.','Akash','D',1,'2026-12-09 11:24:58','2026-12-09 11:24:58'),(8,8,'akashdode','akashdode@test.com','$2a$10$DLIg1gP27dlK7Oaz7zeFCup6.k5s/.ONuqPhIL/1.aai8qULcd5TS','Akash','D',1,'2026-12-09 12:31:48','2026-12-09 12:31:48');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'truckplan'
--

--
-- Dumping routines for database 'truckplan'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-11  1:34:56
