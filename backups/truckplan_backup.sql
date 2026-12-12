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
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `customers`
--

LOCK TABLES `customers` WRITE;
/*!40000 ALTER TABLE `customers` DISABLE KEYS */;
INSERT INTO `customers` VALUES (1,1,'sky','sky','sky@gmail.com','+1 525 256 2201',NULL,NULL,NULL,'2026-12-11 00:11:06','2026-12-11 00:11:06','4545'),(2,1,'A.W. Chesterton Company','Sales Team','info@chesterton.com','+1-781-438-7000','Groveland','Massachusetts, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','860 Salem Street, Groveland, MA 01834, USA'),(3,1,'AAA Products International','Sales Team','info@aaaproducts.com','+1-214-357-3851','Dallas','Texas, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','7114 Harry Hines Blvd, Dallas, TX 75235-4010, USA'),(4,1,'AAH Fluid Power','Sales Team','sales@aahfluidpower.com','+1-586-307-8011','Chesterfield','Michigan, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(5,1,'ACE Controls Inc.','Sales Team','shocks@acecontrols.com','+1-248-476-0213','Farmington Hills','Michigan, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','23435 Industrial Park Drive, Farmington Hills, MI 48335, USA'),(6,1,'Acme Foundry Inc.','Sales Team','info@acmefoundry.net','+1-620-251-6800','Coffeyville','Kansas, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','Coffeyville, KS 67337, USA'),(7,1,'Advance Automation Company','Sales Team','sales@advanceautomation.com','+1-773-539-7633','Chicago','Illinois, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','3526 N Elston Avenue, Chicago, IL 60618, USA'),(8,1,'Advanced Cylinders LLC','Sales Team','sales@advancedcylindersllc.com','+1-909-920-6437','Chino','California, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','13575 Yorba Avenue, Chino, CA 91710, USA'),(9,1,'Aegis Sales & Engineering','Sales Team','info@aegiscnc.com','+1-260-483-4160','Fort Wayne','Indiana, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','5411 Industrial Road, Fort Wayne, IN 46825, USA'),(10,1,'Aggressive Hydraulics','Sales Team','sales@aggressivehydraulics.com','+1-763-792-4000','Cedar','Minnesota, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','Cedar, MN 55011, USA'),(11,1,'Air Hydro Power','Sales Team','sales@airhydropower.com','+1-502-451-1000','Louisville','Kentucky, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(12,1,'AKG of America Inc.','Sales Team','info@akg-america.com','+1-919-563-4286','Mebane','North Carolina, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','7315 Oakwood Street Extension, Mebane, NC 27302, USA'),(13,1,'Aladco LLC','Sales Team','AladcoSales@AEM-Aladco.com','+1-262-544-5994','Waukesha','Wisconsin, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','1100B South Prairie Avenue, Waukesha, WI 53186, USA'),(14,1,'Alco Manufacturing Corporation','Sales Team','sales@alco.com','+1-440-458-5185','Elyria','Ohio, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','10584 Middle Avenue, Elyria, OH 44035, USA'),(15,1,'Amalga Composites Inc.','Sales Team','info@amalgacomposites.com','+1-414-453-9555','West Allis','Wisconsin, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','10600 West Mitchell Street, West Allis, WI 53214, USA'),(16,1,'Amatrol Inc.','Sales Team','info@amatrol.com','+1-812-288-8285','Jeffersonville','Indiana, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','2400 Centennial Blvd, Jeffersonville, IN 47130, USA'),(17,1,'AMETEK APT','Sales Team','apt.sales@ametek.com','+1-248-435-0700','Peck','Michigan, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','6380 Brockway Road, Peck, MI 48466, USA'),(18,1,'Anchor Harvey','Sales Team','syohn@newdims.com','+1-815-923-8300','Union','Illinois, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','6614 South Union Road, Union, IL 60180, USA'),(19,1,'Anfield Industries Inc.','Sales Team','info@anfieldind.com','+1-404-530-3804','Newnan','Georgia, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','375 International Park, Newnan, GA 30265-6400, USA'),(20,1,'Applied Industrial Technologies','Sales Team','info@applied.com','+1-216-426-4000','Cleveland','Ohio, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','One Applied Plaza, Cleveland, OH 44115, USA'),(21,1,'ASCO Numatics','Sales Team','info@emerson.com','+1-973-966-2000','Florham Park','New Jersey, USA','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','50-60 Hanover Road, Florham Park, NJ 07932, USA'),(22,1,'Agnico Eagle Mines Limited','Sales Team','info@agnicoeagle.com','+1-416-947-1212','Toronto','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','Suite 400, 145 King Street East, Toronto, ON M5C 2Y7, Canada'),(23,1,'AGP Mining Consultants Inc.','Sales Team','agp@agpmining.com','+1-416-239-6777','Barrie','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','132 Commerce Park Drive, Unit 620, Barrie, ON L4N 9P6, Canada'),(24,1,'Aeolus Tire Canada Inc.','Sales Team','info@aeolustire.ca','+1-905-829-9888','Oakville','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','2010 Winston Park Drive, Suite 301, Oakville, ON L6H 5R7, Canada'),(25,1,'Bit Service','Sales Team','admin@bitservice.ca','+1-306-653-0988','Saskatoon','Saskatchewan, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','702 46th Street East, Saskatoon, SK, Canada'),(26,1,'Charl-Pol Inc.','Sales Team','gtremblay@charlpol.com','+1-418-544-7355','La Baie','Quebec, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','4653 Chemin St-Anicet, La Baie, QC G7B 0J4, Canada'),(27,1,'Doyen Engineering Ltd.','Sales Team','info@doyenengineering.ca','+1-604-644-1033','Surrey','British Columbia, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','19110 24th Avenue, Suite 110, Surrey, BC V3Z 3S9, Canada'),(28,1,'EPC Canada','Sales Team','svp@epc-groupe.ca','+1-705-642-3265','Kirkland Lake','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','22 Government Road East, PO Box 790, Kirkland Lake, ON, Canada'),(29,1,'Graymont','Sales Team','danderson@graymont.com','+1-403-850-9982','Richmond','British Columbia, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','200-10091 Shellbridge Way, Richmond, BC V6X 3C6, Canada'),(30,1,'Haver & Boecker Niagara','Sales Team','haver@haverboecker.com','+1-905-688-2644','St. Catharines','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','225 Ontario Street, St. Catharines, ON L2R 7B6, Canada'),(31,1,'Hudbay Minerals Inc.','Sales Team','info@hudbayminerals.com','+1-416-362-8181','Toronto','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','Suite 800, 25 York Street, Toronto, ON M5J 2V5, Canada'),(32,1,'InnoTech Alberta','Sales Team','info@innotechalberta.ca','+1-780-450-5111','Edmonton','Alberta, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','250 Karl Clark Road, Edmonton, AB T6N 1E4, Canada'),(33,1,'J. Lanfranco Fastener Systems Inc.','Sales Team',NULL,'+1-613-632-7250','Hawkesbury','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','720 Tupper Street, Hawkesbury, ON K6A 3H2, Canada'),(34,1,'Kubes Steel Inc.','Sales Team','chris@kubesteel.com','+1-905-746-9664','Stoney Creek','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','930 Arvin Avenue, Stoney Creek, ON, Canada'),(35,1,'KSB Pumps Inc.','Sales Team','canada@ksb.com','+1-905-568-9200','Mississauga','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','5205 Tomken Road, Mississauga, ON L4W 3N8, Canada'),(36,1,'Maestro Digital Mine','Sales Team','sales@maestrodigitalmine.com','+1-705-805-6918','Sudbury','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','87 Magill Street, Sudbury, ON P3Y 1K6, Canada'),(37,1,'McCue Engineering Contractors','Sales Team','info@mccuecontracting.com','+1-604-940-2828','Delta','British Columbia, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','203-8291 92nd Street, Delta, BC, Canada'),(38,1,'NETZSCH Canada Inc.','Sales Team','ntc@netzsch.com','+1-705-797-8426','Barrie','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','500 Welham Road, Barrie, ON, Canada'),(39,1,'PacificOra Industrial Systems Ltd.','Sales Team','fraser.bringeland@pacificora.ca','+1-604-614-3198','Surrey','British Columbia, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','14240 29A Avenue, Surrey, BC V4P 2H6, Canada'),(40,1,'Tsubaki of Canada Limited','Sales Team','insidesales@tsubaki.ca','+1-905-676-0400','Mississauga','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','1630 Drew Road, Mississauga, ON L5S 1J6, Canada'),(41,1,'Paisley Products of Canada Inc.','Sales Team',NULL,'+1-416-751-3700','Toronto','Ontario, Canada','ACTIVE','2026-12-12 12:32:12','2026-12-12 12:32:12','40 Upton Road, Toronto, ON M1L 2B9, Canada');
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
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `dispatches`
--

LOCK TABLES `dispatches` WRITE;
/*!40000 ALTER TABLE `dispatches` DISABLE KEYS */;
INSERT INTO `dispatches` VALUES (2,1,148,1,1,1,'2026-12-13','COMPLETED',2840.00,NULL,'2026-12-12 13:39:51'),(3,1,168,32,51,2,'2026-12-13','IN_TRANSIT',3200.00,NULL,'2026-12-12 14:09:36'),(4,1,188,33,52,3,'2026-12-13','ASSIGNED',3500.00,NULL,'2026-12-12 14:09:51'),(5,1,208,34,53,5,'2026-12-13','ASSIGNED',3800.00,NULL,'2026-12-12 14:09:57'),(6,1,228,35,1,7,'2026-12-13','ASSIGNED',4100.00,NULL,'2026-12-12 14:10:03'),(7,1,248,41,6,10,'2026-12-13','ASSIGNED',4400.00,NULL,'2026-12-12 14:10:07');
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
  `order_id` bigint DEFAULT NULL,
  `dispatch_id` bigint DEFAULT NULL,
  `shipment_id` bigint DEFAULT NULL,
  `document_name` varchar(255) DEFAULT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `file_path` varchar(1000) DEFAULT NULL,
  `document_type` varchar(100) DEFAULT NULL,
  `reference_number` varchar(100) DEFAULT NULL,
  `description` text,
  `content_type` varchar(150) DEFAULT NULL,
  `file_size` bigint DEFAULT NULL,
  `uploaded_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_documents_company_uploaded` (`company_id`,`uploaded_at`),
  KEY `idx_documents_order` (`order_id`),
  KEY `idx_documents_dispatch` (`dispatch_id`),
  KEY `idx_documents_shipment` (`shipment_id`),
  CONSTRAINT `documents_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_documents_dispatch` FOREIGN KEY (`dispatch_id`) REFERENCES `dispatches` (`id`),
  CONSTRAINT `fk_documents_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `fk_documents_shipment` FOREIGN KEY (`shipment_id`) REFERENCES `shipments` (`id`)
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
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `drivers`
--

LOCK TABLES `drivers` WRITE;
/*!40000 ALTER TABLE `drivers` DISABLE KEYS */;
INSERT INTO `drivers` VALUES (1,1,'Michael','Anderson','+1-202-555-0101','michael.anderson@example.com','US-NY-CDL-1001','New York, USA','2028-06-15','AVAILABLE','2026-12-10 12:36:46'),(2,1,'James','Wilson','+1-202-555-0102','james.wilson@example.com','US-MI-CDL-1002','Michigan, USA','2027-09-20','ON_DUTY','2026-12-10 12:36:46'),(3,1,'Robert','Taylor','+1-202-555-0103','robert.taylor@example.com','US-WA-CDL-1003','Washington, USA','2029-01-12','ON_DUTY','2026-12-10 12:36:46'),(4,1,'David','Thomas','+1-202-555-0104','david.thomas@example.com','US-IL-CDL-1004','Illinois, USA','2028-11-30','ON_DUTY','2026-12-10 12:36:46'),(5,1,'William','Jackson','+1-202-555-0105','william.jackson@example.com','US-TX-CDL-1005','Texas, USA','2027-12-18','ON_DUTY','2026-12-10 12:36:46'),(6,1,'Christopher','White','+1-202-555-0106','christopher.white@example.com','US-OH-CDL-1006','Ohio, USA','2028-04-25','AVAILABLE','2026-12-10 12:36:46'),(7,1,'Daniel','Harris','+1-202-555-0107','daniel.harris@example.com','US-PA-CDL-1007','Pennsylvania, USA','2029-03-10','ON_DUTY','2026-12-10 12:36:46'),(8,1,'Matthew','Martin','+1-202-555-0108','matthew.martin@example.com','US-MN-CDL-1008','Minnesota, USA','2027-08-14','ON_DUTY','2026-12-10 12:36:46'),(9,1,'Anthony','Garcia','+1-202-555-0109','anthony.garcia@example.com','US-CA-CDL-1009','California, USA','2028-10-05','INACTIVE','2026-12-10 12:36:46'),(10,1,'Joseph','Robinson','+1-202-555-0110','joseph.robinson@example.com','US-MA-CDL-1010','Massachusetts, USA','2029-05-22','ON_DUTY','2026-12-10 12:36:46'),(11,1,'Liam','Campbell','+1-416-555-0101','liam.campbell@example.com','CA-ON-CDL-2001','Ontario, Canada','2028-07-19','AVAILABLE','2026-12-10 12:36:46'),(12,1,'Noah','Mitchell','+1-416-555-0102','noah.mitchell@example.com','CA-QC-CDL-2002','Quebec, Canada','2027-10-24','ON_DUTY','2026-12-10 12:36:46'),(13,1,'Oliver','Carter','+1-416-555-0103','oliver.carter@example.com','CA-AB-CDL-2003','Alberta, Canada','2029-02-16','AVAILABLE','2026-12-10 12:36:46'),(14,1,'Elijah','Phillips','+1-416-555-0104','elijah.phillips@example.com','CA-BC-CDL-2004','British Columbia, Canada','2028-12-08','ON_DUTY','2026-12-10 12:36:46'),(15,1,'Lucas','Evans','+1-416-555-0105','lucas.evans@example.com','CA-MB-CDL-2005','Manitoba, Canada','2027-11-11','AVAILABLE','2026-12-10 12:36:46'),(16,1,'Benjamin','Parker','+1-416-555-0106','benjamin.parker@example.com','CA-ON-CDL-2006','Ontario, Canada','2028-05-29','ON_LEAVE','2026-12-10 12:36:46'),(17,1,'Ethan','Edwards','+1-416-555-0107','ethan.edwards@example.com','CA-QC-CDL-2007','Quebec, Canada','2029-04-17','AVAILABLE','2026-12-10 12:36:46'),(18,1,'Alexander','Collins','+1-416-555-0108','alexander.collins@example.com','CA-AB-CDL-2008','Alberta, Canada','2027-07-23','ON_DUTY','2026-12-10 12:36:46'),(19,1,'Henry','Stewart','+1-416-555-0109','henry.stewart@example.com','CA-BC-CDL-2009','British Columbia, Canada','2028-09-14','ON_DUTY','2026-12-10 12:36:46'),(20,1,'Jack','Morris','+1-416-555-0110','jack.morris@example.com','CA-ON-CDL-2010','Ontario, Canada','2029-06-03','AVAILABLE','2026-12-10 12:36:46'),(21,1,'Benjamin','Cooper','+1-212-555-0101','benjamin.cooper101@example.com','US-NY-CDL-1031','New York, USA','2028-06-30','AVAILABLE','2026-12-12 12:48:27'),(22,1,'Samuel','Bennett','+1-617-555-0102','samuel.bennett102@example.com','US-MA-CDL-1032','Massachusetts, USA','2028-08-31','AVAILABLE','2026-12-12 12:48:27'),(23,1,'Matthew','Collins','+1-214-555-0103','matthew.collins103@example.com','US-TX-CDL-1033','Texas, USA','2029-01-31','AVAILABLE','2026-12-12 12:48:27'),(24,1,'Anthony','Stewart','+1-313-555-0104','anthony.stewart104@example.com','US-MI-CDL-1034','Michigan, USA','2028-11-30','AVAILABLE','2026-12-12 12:48:27'),(25,1,'Christopher','Morris','+1-312-555-0105','christopher.morris105@example.com','US-IL-CDL-1035','Illinois, USA','2029-03-31','AVAILABLE','2026-12-12 12:48:27'),(26,1,'Andrew','Rogers','+1-206-555-0106','andrew.rogers106@example.com','US-WA-CDL-1036','Washington, USA','2028-09-30','AVAILABLE','2026-12-12 12:48:27'),(27,1,'Joshua','Reed','+1-404-555-0107','joshua.reed107@example.com','US-GA-CDL-1037','Georgia, USA','2029-04-30','AVAILABLE','2026-12-12 12:48:27'),(28,1,'Ryan','Cook','+1-317-555-0108','ryan.cook108@example.com','US-IN-CDL-1038','Indiana, USA','2028-12-31','AVAILABLE','2026-12-12 12:48:27'),(29,1,'Brandon','Morgan','+1-502-555-0109','brandon.morgan109@example.com','US-KY-CDL-1039','Kentucky, USA','2029-05-31','AVAILABLE','2026-12-12 12:48:27'),(30,1,'Kevin','Bell','+1-919-555-0110','kevin.bell110@example.com','US-NC-CDL-1040','North Carolina, USA','2028-10-31','AVAILABLE','2026-12-12 12:48:27'),(31,1,'Jason','Murphy','+1-216-555-0111','jason.murphy111@example.com','US-OH-CDL-1041','Ohio, USA','2029-06-30','AVAILABLE','2026-12-12 12:48:27'),(32,1,'Justin','Bailey','+1-414-555-0112','justin.bailey112@example.com','US-WI-CDL-1042','Wisconsin, USA','2028-07-31','ON_DUTY','2026-12-12 12:48:27'),(33,1,'Eric','Rivera','+1-612-555-0113','eric.rivera113@example.com','US-MN-CDL-1043','Minnesota, USA','2029-02-28','ON_DUTY','2026-12-12 12:48:27'),(34,1,'Steven','Cooper','+1-215-555-0114','steven.cooper114@example.com','US-PA-CDL-1044','Pennsylvania, USA','2028-05-31','ON_DUTY','2026-12-12 12:48:27'),(35,1,'Thomas','Richardson','+1-314-555-0115','thomas.richardson115@example.com','US-MO-CDL-1045','Missouri, USA','2029-07-31','AVAILABLE','2026-12-12 12:48:27'),(36,1,'Noah','Mitchell','+1-416-555-0201','noah.mitchell201@example.com','CA-ON-CDL-2031','Ontario, Canada','2028-06-30','AVAILABLE','2026-12-12 12:48:27'),(37,1,'Logan','Perez','+1-905-555-0202','logan.perez202@example.com','CA-ON-CDL-2032','Ontario, Canada','2028-09-30','AVAILABLE','2026-12-12 12:48:27'),(38,1,'Mason','Roberts','+1-514-555-0203','mason.roberts203@example.com','CA-QC-CDL-2033','Quebec, Canada','2029-01-31','AVAILABLE','2026-12-12 12:48:27'),(39,1,'Ethan','Turner','+1-604-555-0204','ethan.turner204@example.com','CA-BC-CDL-2034','British Columbia, Canada','2028-12-31','AVAILABLE','2026-12-12 12:48:27'),(40,1,'Jacob','Phillips','+1-780-555-0205','jacob.phillips205@example.com','CA-AB-CDL-2035','Alberta, Canada','2029-03-31','AVAILABLE','2026-12-12 12:48:27'),(41,1,'Daniel','Parker','+1-204-555-0206','daniel.parker206@example.com','CA-MB-CDL-2036','Manitoba, Canada','2028-08-31','AVAILABLE','2026-12-12 12:48:27'),(42,1,'Gabriel','Edwards','+1-306-555-0207','gabriel.edwards207@example.com','CA-SK-CDL-2037','Saskatchewan, Canada','2029-04-30','AVAILABLE','2026-12-12 12:48:27'),(43,1,'Alexander','Stewart','+1-902-555-0208','alexander.stewart208@example.com','CA-NS-CDL-2038','Nova Scotia, Canada','2028-11-30','AVAILABLE','2026-12-12 12:48:27'),(44,1,'Lucas','Sanchez','+1-506-555-0209','lucas.sanchez209@example.com','CA-NB-CDL-2039','New Brunswick, Canada','2029-05-31','AVAILABLE','2026-12-12 12:48:27'),(45,1,'Henry','Morris','+1-709-555-0210','henry.morris210@example.com','CA-NL-CDL-2040','Newfoundland and Labrador, Canada','2028-10-31','AVAILABLE','2026-12-12 12:48:27'),(46,1,'Owen','Rogers','+1-416-555-0211','owen.rogers211@example.com','CA-ON-CDL-2041','Ontario, Canada','2029-06-30','AVAILABLE','2026-12-12 12:48:27'),(47,1,'Jack','Reed','+1-905-555-0212','jack.reed212@example.com','CA-ON-CDL-2042','Ontario, Canada','2028-07-31','AVAILABLE','2026-12-12 12:48:27'),(48,1,'Caleb','Cook','+1-514-555-0213','caleb.cook213@example.com','CA-QC-CDL-2043','Quebec, Canada','2029-02-28','ON_DUTY','2026-12-12 12:48:27'),(49,1,'Nathan','Morgan','+1-604-555-0214','nathan.morgan214@example.com','CA-BC-CDL-2044','British Columbia, Canada','2028-05-31','ON_DUTY','2026-12-12 12:48:27'),(50,1,'Dylan','Murphy','+1-780-555-0215','dylan.murphy215@example.com','CA-AB-CDL-2045','Alberta, Canada','2029-07-31','AVAILABLE','2026-12-12 12:48:27');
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
INSERT INTO `flyway_schema_history` VALUES (1,'1','initial schema','SQL','V1__initial_schema.sql',1434813338,'truckplan','2026-12-08 12:35:09',586,1),(2,'2','seed roles','SQL','V2__seed_roles.sql',303180629,'truckplan','2026-12-08 12:35:10',22,1),(3,'3','add customer address','SQL','V3__add_customer_address.sql',484577296,'truckplan','2026-12-10 11:10:48',218,1),(4,'4','add order shipment addresses','SQL','V4__add_order_shipment_addresses.sql',2035720208,'truckplan','2026-12-12 11:41:56',243,1),(5,'5','add shipment tracking number','SQL','V5__add_shipment_tracking_number.sql',1115497878,'truckplan','2026-12-12 11:47:41',426,1),(6,'6','extend documents table','SQL','V6__extend_documents_table.sql',24810968,'truckplan','2026-12-12 16:00:09',517,1);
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
  `origin_address` varchar(1000) DEFAULT NULL,
  `destination_address` varchar(1000) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_number` (`order_number`),
  KEY `company_id` (`company_id`),
  KEY `customer_id` (`customer_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=257 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,1,1,'ORD-754FEF9F','PENDING','Electronicd',42000.00,20,2000.00,'2026-12-14','2026-12-16','DRY VAN','2026-12-11 00:12:11','2026-12-11 00:12:11',NULL,NULL),(129,1,2,'ORD-120-0001','PENDING','Automotive Parts',11873.00,4,1817.00,'2026-12-14','2026-12-16','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','860 Salem Street, Groveland, MA 01834, USA','1630 Drew Road, Mississauga, ON, Canada'),(130,1,3,'ORD-120-0002','PENDING','Furniture',13746.00,7,2134.00,'2026-12-15','2026-12-18','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','7114 Harry Hines Blvd, Dallas, TX 75235-4010, USA','2500 Dixie Road, Mississauga, ON, Canada'),(131,1,4,'ORD-120-0003','PENDING','Industrial Machinery',15619.00,10,2451.00,'2026-12-16','2026-12-20','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','50751 E Russell Schmidt, Chesterfield, MI 48051, USA','225 Ontario Street, St. Catharines, ON, Canada'),(132,1,5,'ORD-120-0004','PENDING','Packaged Food',17492.00,13,2768.00,'2026-12-17','2026-12-18','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','23435 Industrial Park Drive, Farmington Hills, MI 48335, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(133,1,6,'ORD-120-0005','PENDING','Medical Supplies',19365.00,16,3085.00,'2026-12-18','2026-12-20','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Coffeyville, KS 67337, USA','500 Welham Road, Barrie, ON, Canada'),(134,1,7,'ORD-120-0006','PENDING','Textiles',21238.00,19,3402.00,'2026-12-19','2026-12-22','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','3526 N Elston Avenue, Chicago, IL 60618, USA','1630 Drew Road, Mississauga, ON, Canada'),(135,1,8,'ORD-120-0007','PENDING','Construction Materials',23111.00,22,3719.00,'2026-12-20','2026-12-24','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','13575 Yorba Avenue, Chino, CA 91710, USA','2500 Dixie Road, Mississauga, ON, Canada'),(136,1,9,'ORD-120-0008','PENDING','Consumer Goods',24984.00,1,4036.00,'2026-12-21','2026-12-22','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','5411 Industrial Road, Fort Wayne, IN 46825, USA','225 Ontario Street, St. Catharines, ON, Canada'),(137,1,10,'ORD-120-0009','PENDING','Plastic Products',26857.00,4,4353.00,'2026-12-22','2026-12-24','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Cedar, MN 55011, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(138,1,11,'ORD-120-0010','PENDING','Electronics',28730.00,7,4670.00,'2026-12-23','2026-12-26','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','2550 Blankenbaker Parkway, Louisville, KY 40299, USA','500 Welham Road, Barrie, ON, Canada'),(139,1,12,'ORD-120-0011','PENDING','Automotive Parts',30603.00,10,4987.00,'2026-12-24','2026-12-28','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','7315 Oakwood Street Extension, Mebane, NC 27302, USA','1630 Drew Road, Mississauga, ON, Canada'),(140,1,13,'ORD-120-0012','PENDING','Furniture',32476.00,13,5304.00,'2026-12-25','2026-12-26','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','1100B South Prairie Avenue, Waukesha, WI 53186, USA','2500 Dixie Road, Mississauga, ON, Canada'),(141,1,14,'ORD-120-0013','PENDING','Industrial Machinery',34349.00,16,5621.00,'2026-12-26','2026-12-28','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','10584 Middle Avenue, Elyria, OH 44035, USA','225 Ontario Street, St. Catharines, ON, Canada'),(142,1,15,'ORD-120-0014','PENDING','Packaged Food',36222.00,19,5938.00,'2026-12-27','2026-12-30','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','10600 West Mitchell Street, West Allis, WI 53214, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(143,1,16,'ORD-120-0015','PENDING','Medical Supplies',38095.00,22,6255.00,'2026-12-28','2027-01-01','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','2400 Centennial Blvd, Jeffersonville, IN 47130, USA','500 Welham Road, Barrie, ON, Canada'),(144,1,17,'ORD-120-0016','PENDING','Textiles',39968.00,1,1572.00,'2026-12-29','2026-12-30','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','6380 Brockway Road, Peck, MI 48466, USA','1630 Drew Road, Mississauga, ON, Canada'),(145,1,18,'ORD-120-0017','PENDING','Construction Materials',41841.00,4,1889.00,'2026-12-30','2027-01-01','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','6614 South Union Road, Union, IL 60180, USA','2500 Dixie Road, Mississauga, ON, Canada'),(146,1,19,'ORD-120-0018','PENDING','Consumer Goods',43714.00,7,2206.00,'2026-12-31','2027-01-03','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','375 International Park, Newnan, GA 30265-6400, USA','225 Ontario Street, St. Catharines, ON, Canada'),(147,1,20,'ORD-120-0019','PENDING','Plastic Products',11587.00,10,2523.00,'2027-01-01','2027-01-05','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','One Applied Plaza, Cleveland, OH 44115, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(148,1,21,'ORD-120-0020','PENDING','Electronics',13460.00,13,2840.00,'2026-12-13','2026-12-14','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','50-60 Hanover Road, Florham Park, NJ 07932, USA','500 Welham Road, Barrie, ON, Canada'),(149,1,22,'ORD-120-0021','PENDING','Automotive Parts',15333.00,16,3157.00,'2026-12-14','2026-12-16','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Suite 400, 145 King Street East, Toronto, ON M5C 2Y7, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(150,1,23,'ORD-120-0022','PENDING','Furniture',17206.00,19,3474.00,'2026-12-15','2026-12-18','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','132 Commerce Park Drive, Unit 620, Barrie, ON L4N 9P6, Canada','860 Salem Street, Groveland, MA 01834, USA'),(151,1,24,'ORD-120-0023','PENDING','Industrial Machinery',19079.00,22,3791.00,'2026-12-16','2026-12-20','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','2010 Winston Park Drive, Suite 301, Oakville, ON L6H 5R7, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(152,1,25,'ORD-120-0024','PENDING','Packaged Food',20952.00,1,4108.00,'2026-12-17','2026-12-18','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','702 46th Street East, Saskatoon, SK, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(153,1,26,'ORD-120-0025','PENDING','Medical Supplies',22825.00,4,4425.00,'2026-12-18','2026-12-20','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','4653 Chemin St-Anicet, La Baie, QC G7B 0J4, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(154,1,27,'ORD-120-0026','PENDING','Textiles',24698.00,7,4742.00,'2026-12-19','2026-12-22','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','19110 24th Avenue, Suite 110, Surrey, BC V3Z 3S9, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(155,1,28,'ORD-120-0027','PENDING','Construction Materials',26571.00,10,5059.00,'2026-12-20','2026-12-24','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','22 Government Road East, PO Box 790, Kirkland Lake, ON, Canada','860 Salem Street, Groveland, MA 01834, USA'),(156,1,29,'ORD-120-0028','PENDING','Consumer Goods',28444.00,13,5376.00,'2026-12-21','2026-12-22','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','200-10091 Shellbridge Way, Richmond, BC V6X 3C6, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(157,1,30,'ORD-120-0029','PENDING','Plastic Products',30317.00,16,5693.00,'2026-12-22','2026-12-24','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','225 Ontario Street, St. Catharines, ON L2R 7B6, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(158,1,31,'ORD-120-0030','PENDING','Electronics',32190.00,19,6010.00,'2026-12-23','2026-12-26','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','Suite 800, 25 York Street, Toronto, ON M5J 2V5, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(159,1,32,'ORD-120-0031','PENDING','Automotive Parts',34063.00,22,6327.00,'2026-12-24','2026-12-28','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','250 Karl Clark Road, Edmonton, AB T6N 1E4, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(160,1,33,'ORD-120-0032','PENDING','Furniture',35936.00,1,1644.00,'2026-12-25','2026-12-26','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','720 Tupper Street, Hawkesbury, ON K6A 3H2, Canada','860 Salem Street, Groveland, MA 01834, USA'),(161,1,34,'ORD-120-0033','PENDING','Industrial Machinery',37809.00,4,1961.00,'2026-12-26','2026-12-28','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','930 Arvin Avenue, Stoney Creek, ON, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(162,1,35,'ORD-120-0034','PENDING','Packaged Food',39682.00,7,2278.00,'2026-12-27','2026-12-30','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','5205 Tomken Road, Mississauga, ON L4W 3N8, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(163,1,36,'ORD-120-0035','PENDING','Medical Supplies',41555.00,10,2595.00,'2026-12-28','2027-01-01','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','87 Magill Street, Sudbury, ON P3Y 1K6, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(164,1,37,'ORD-120-0036','PENDING','Textiles',43428.00,13,2912.00,'2026-12-29','2026-12-30','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','203-8291 92nd Street, Delta, BC, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(165,1,38,'ORD-120-0037','PENDING','Construction Materials',11301.00,16,3229.00,'2026-12-30','2027-01-01','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','500 Welham Road, Barrie, ON, Canada','860 Salem Street, Groveland, MA 01834, USA'),(166,1,39,'ORD-120-0038','PENDING','Consumer Goods',13174.00,19,3546.00,'2026-12-31','2027-01-03','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','14240 29A Avenue, Surrey, BC V4P 2H6, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(167,1,40,'ORD-120-0039','PENDING','Plastic Products',15047.00,22,3863.00,'2027-01-01','2027-01-05','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','1630 Drew Road, Mississauga, ON L5S 1J6, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(168,1,41,'ORD-120-0040','PENDING','Electronics',16920.00,1,4180.00,'2026-12-13','2026-12-14','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','40 Upton Road, Toronto, ON M1L 2B9, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(169,1,2,'ORD-120-0041','PENDING','Automotive Parts',18793.00,4,4497.00,'2026-12-14','2026-12-16','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','860 Salem Street, Groveland, MA 01834, USA','1630 Drew Road, Mississauga, ON, Canada'),(170,1,3,'ORD-120-0042','PENDING','Furniture',20666.00,7,4814.00,'2026-12-15','2026-12-18','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','7114 Harry Hines Blvd, Dallas, TX 75235-4010, USA','2500 Dixie Road, Mississauga, ON, Canada'),(171,1,4,'ORD-120-0043','PENDING','Industrial Machinery',22539.00,10,5131.00,'2026-12-16','2026-12-20','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','50751 E Russell Schmidt, Chesterfield, MI 48051, USA','225 Ontario Street, St. Catharines, ON, Canada'),(172,1,5,'ORD-120-0044','PENDING','Packaged Food',24412.00,13,5448.00,'2026-12-17','2026-12-18','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','23435 Industrial Park Drive, Farmington Hills, MI 48335, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(173,1,6,'ORD-120-0045','PENDING','Medical Supplies',26285.00,16,5765.00,'2026-12-18','2026-12-20','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Coffeyville, KS 67337, USA','500 Welham Road, Barrie, ON, Canada'),(174,1,7,'ORD-120-0046','PENDING','Textiles',28158.00,19,6082.00,'2026-12-19','2026-12-22','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','3526 N Elston Avenue, Chicago, IL 60618, USA','1630 Drew Road, Mississauga, ON, Canada'),(175,1,8,'ORD-120-0047','PENDING','Construction Materials',30031.00,22,6399.00,'2026-12-20','2026-12-24','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','13575 Yorba Avenue, Chino, CA 91710, USA','2500 Dixie Road, Mississauga, ON, Canada'),(176,1,9,'ORD-120-0048','PENDING','Consumer Goods',31904.00,1,1716.00,'2026-12-21','2026-12-22','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','5411 Industrial Road, Fort Wayne, IN 46825, USA','225 Ontario Street, St. Catharines, ON, Canada'),(177,1,10,'ORD-120-0049','PENDING','Plastic Products',33777.00,4,2033.00,'2026-12-22','2026-12-24','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Cedar, MN 55011, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(178,1,11,'ORD-120-0050','PENDING','Electronics',35650.00,7,2350.00,'2026-12-23','2026-12-26','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','2550 Blankenbaker Parkway, Louisville, KY 40299, USA','500 Welham Road, Barrie, ON, Canada'),(179,1,12,'ORD-120-0051','PENDING','Automotive Parts',37523.00,10,2667.00,'2026-12-24','2026-12-28','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','7315 Oakwood Street Extension, Mebane, NC 27302, USA','1630 Drew Road, Mississauga, ON, Canada'),(180,1,13,'ORD-120-0052','PENDING','Furniture',39396.00,13,2984.00,'2026-12-25','2026-12-26','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','1100B South Prairie Avenue, Waukesha, WI 53186, USA','2500 Dixie Road, Mississauga, ON, Canada'),(181,1,14,'ORD-120-0053','PENDING','Industrial Machinery',41269.00,16,3301.00,'2026-12-26','2026-12-28','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','10584 Middle Avenue, Elyria, OH 44035, USA','225 Ontario Street, St. Catharines, ON, Canada'),(182,1,15,'ORD-120-0054','PENDING','Packaged Food',43142.00,19,3618.00,'2026-12-27','2026-12-30','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','10600 West Mitchell Street, West Allis, WI 53214, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(183,1,16,'ORD-120-0055','PENDING','Medical Supplies',11015.00,22,3935.00,'2026-12-28','2027-01-01','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','2400 Centennial Blvd, Jeffersonville, IN 47130, USA','500 Welham Road, Barrie, ON, Canada'),(184,1,17,'ORD-120-0056','PENDING','Textiles',12888.00,1,4252.00,'2026-12-29','2026-12-30','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','6380 Brockway Road, Peck, MI 48466, USA','1630 Drew Road, Mississauga, ON, Canada'),(185,1,18,'ORD-120-0057','PENDING','Construction Materials',14761.00,4,4569.00,'2026-12-30','2027-01-01','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','6614 South Union Road, Union, IL 60180, USA','2500 Dixie Road, Mississauga, ON, Canada'),(186,1,19,'ORD-120-0058','PENDING','Consumer Goods',16634.00,7,4886.00,'2026-12-31','2027-01-03','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','375 International Park, Newnan, GA 30265-6400, USA','225 Ontario Street, St. Catharines, ON, Canada'),(187,1,20,'ORD-120-0059','PENDING','Plastic Products',18507.00,10,5203.00,'2027-01-01','2027-01-05','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','One Applied Plaza, Cleveland, OH 44115, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(188,1,21,'ORD-120-0060','PENDING','Electronics',20380.00,13,5520.00,'2026-12-13','2026-12-14','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','50-60 Hanover Road, Florham Park, NJ 07932, USA','500 Welham Road, Barrie, ON, Canada'),(189,1,22,'ORD-120-0061','PENDING','Automotive Parts',22253.00,16,5837.00,'2026-12-14','2026-12-16','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Suite 400, 145 King Street East, Toronto, ON M5C 2Y7, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(190,1,23,'ORD-120-0062','PENDING','Furniture',24126.00,19,6154.00,'2026-12-15','2026-12-18','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','132 Commerce Park Drive, Unit 620, Barrie, ON L4N 9P6, Canada','860 Salem Street, Groveland, MA 01834, USA'),(191,1,24,'ORD-120-0063','PENDING','Industrial Machinery',25999.00,22,6471.00,'2026-12-16','2026-12-20','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','2010 Winston Park Drive, Suite 301, Oakville, ON L6H 5R7, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(192,1,25,'ORD-120-0064','PENDING','Packaged Food',27872.00,1,1788.00,'2026-12-17','2026-12-18','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','702 46th Street East, Saskatoon, SK, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(193,1,26,'ORD-120-0065','PENDING','Medical Supplies',29745.00,4,2105.00,'2026-12-18','2026-12-20','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','4653 Chemin St-Anicet, La Baie, QC G7B 0J4, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(194,1,27,'ORD-120-0066','PENDING','Textiles',31618.00,7,2422.00,'2026-12-19','2026-12-22','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','19110 24th Avenue, Suite 110, Surrey, BC V3Z 3S9, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(195,1,28,'ORD-120-0067','PENDING','Construction Materials',33491.00,10,2739.00,'2026-12-20','2026-12-24','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','22 Government Road East, PO Box 790, Kirkland Lake, ON, Canada','860 Salem Street, Groveland, MA 01834, USA'),(196,1,29,'ORD-120-0068','PENDING','Consumer Goods',35364.00,13,3056.00,'2026-12-21','2026-12-22','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','200-10091 Shellbridge Way, Richmond, BC V6X 3C6, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(197,1,30,'ORD-120-0069','PENDING','Plastic Products',37237.00,16,3373.00,'2026-12-22','2026-12-24','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','225 Ontario Street, St. Catharines, ON L2R 7B6, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(198,1,31,'ORD-120-0070','PENDING','Electronics',39110.00,19,3690.00,'2026-12-23','2026-12-26','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','Suite 800, 25 York Street, Toronto, ON M5J 2V5, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(199,1,32,'ORD-120-0071','PENDING','Automotive Parts',40983.00,22,4007.00,'2026-12-24','2026-12-28','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','250 Karl Clark Road, Edmonton, AB T6N 1E4, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(200,1,33,'ORD-120-0072','PENDING','Furniture',42856.00,1,4324.00,'2026-12-25','2026-12-26','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','720 Tupper Street, Hawkesbury, ON K6A 3H2, Canada','860 Salem Street, Groveland, MA 01834, USA'),(201,1,34,'ORD-120-0073','PENDING','Industrial Machinery',10729.00,4,4641.00,'2026-12-26','2026-12-28','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','930 Arvin Avenue, Stoney Creek, ON, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(202,1,35,'ORD-120-0074','PENDING','Packaged Food',12602.00,7,4958.00,'2026-12-27','2026-12-30','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','5205 Tomken Road, Mississauga, ON L4W 3N8, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(203,1,36,'ORD-120-0075','PENDING','Medical Supplies',14475.00,10,5275.00,'2026-12-28','2027-01-01','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','87 Magill Street, Sudbury, ON P3Y 1K6, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(204,1,37,'ORD-120-0076','PENDING','Textiles',16348.00,13,5592.00,'2026-12-29','2026-12-30','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','203-8291 92nd Street, Delta, BC, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(205,1,38,'ORD-120-0077','PENDING','Construction Materials',18221.00,16,5909.00,'2026-12-30','2027-01-01','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','500 Welham Road, Barrie, ON, Canada','860 Salem Street, Groveland, MA 01834, USA'),(206,1,39,'ORD-120-0078','PENDING','Consumer Goods',20094.00,19,6226.00,'2026-12-31','2027-01-03','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','14240 29A Avenue, Surrey, BC V4P 2H6, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(207,1,40,'ORD-120-0079','PENDING','Plastic Products',21967.00,22,1543.00,'2027-01-01','2027-01-05','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','1630 Drew Road, Mississauga, ON L5S 1J6, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(208,1,41,'ORD-120-0080','PENDING','Electronics',23840.00,1,1860.00,'2026-12-13','2026-12-14','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','40 Upton Road, Toronto, ON M1L 2B9, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(209,1,2,'ORD-120-0081','PENDING','Automotive Parts',25713.00,4,2177.00,'2026-12-14','2026-12-16','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','860 Salem Street, Groveland, MA 01834, USA','1630 Drew Road, Mississauga, ON, Canada'),(210,1,3,'ORD-120-0082','PENDING','Furniture',27586.00,7,2494.00,'2026-12-15','2026-12-18','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','7114 Harry Hines Blvd, Dallas, TX 75235-4010, USA','2500 Dixie Road, Mississauga, ON, Canada'),(211,1,4,'ORD-120-0083','PENDING','Industrial Machinery',29459.00,10,2811.00,'2026-12-16','2026-12-20','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','50751 E Russell Schmidt, Chesterfield, MI 48051, USA','225 Ontario Street, St. Catharines, ON, Canada'),(212,1,5,'ORD-120-0084','PENDING','Packaged Food',31332.00,13,3128.00,'2026-12-17','2026-12-18','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','23435 Industrial Park Drive, Farmington Hills, MI 48335, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(213,1,6,'ORD-120-0085','PENDING','Medical Supplies',33205.00,16,3445.00,'2026-12-18','2026-12-20','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Coffeyville, KS 67337, USA','500 Welham Road, Barrie, ON, Canada'),(214,1,7,'ORD-120-0086','PENDING','Textiles',35078.00,19,3762.00,'2026-12-19','2026-12-22','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','3526 N Elston Avenue, Chicago, IL 60618, USA','1630 Drew Road, Mississauga, ON, Canada'),(215,1,8,'ORD-120-0087','PENDING','Construction Materials',36951.00,22,4079.00,'2026-12-20','2026-12-24','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','13575 Yorba Avenue, Chino, CA 91710, USA','2500 Dixie Road, Mississauga, ON, Canada'),(216,1,9,'ORD-120-0088','PENDING','Consumer Goods',38824.00,1,4396.00,'2026-12-21','2026-12-22','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','5411 Industrial Road, Fort Wayne, IN 46825, USA','225 Ontario Street, St. Catharines, ON, Canada'),(217,1,10,'ORD-120-0089','PENDING','Plastic Products',40697.00,4,4713.00,'2026-12-22','2026-12-24','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Cedar, MN 55011, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(218,1,11,'ORD-120-0090','PENDING','Electronics',42570.00,7,5030.00,'2026-12-23','2026-12-26','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','2550 Blankenbaker Parkway, Louisville, KY 40299, USA','500 Welham Road, Barrie, ON, Canada'),(219,1,12,'ORD-120-0091','PENDING','Automotive Parts',10443.00,10,5347.00,'2026-12-24','2026-12-28','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','7315 Oakwood Street Extension, Mebane, NC 27302, USA','1630 Drew Road, Mississauga, ON, Canada'),(220,1,13,'ORD-120-0092','PENDING','Furniture',12316.00,13,5664.00,'2026-12-25','2026-12-26','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','1100B South Prairie Avenue, Waukesha, WI 53186, USA','2500 Dixie Road, Mississauga, ON, Canada'),(221,1,14,'ORD-120-0093','PENDING','Industrial Machinery',14189.00,16,5981.00,'2026-12-26','2026-12-28','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','10584 Middle Avenue, Elyria, OH 44035, USA','225 Ontario Street, St. Catharines, ON, Canada'),(222,1,15,'ORD-120-0094','PENDING','Packaged Food',16062.00,19,6298.00,'2026-12-27','2026-12-30','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','10600 West Mitchell Street, West Allis, WI 53214, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(223,1,16,'ORD-120-0095','PENDING','Medical Supplies',17935.00,22,1615.00,'2026-12-28','2027-01-01','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','2400 Centennial Blvd, Jeffersonville, IN 47130, USA','500 Welham Road, Barrie, ON, Canada'),(224,1,17,'ORD-120-0096','PENDING','Textiles',19808.00,1,1932.00,'2026-12-29','2026-12-30','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','6380 Brockway Road, Peck, MI 48466, USA','1630 Drew Road, Mississauga, ON, Canada'),(225,1,18,'ORD-120-0097','PENDING','Construction Materials',21681.00,4,2249.00,'2026-12-30','2027-01-01','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','6614 South Union Road, Union, IL 60180, USA','2500 Dixie Road, Mississauga, ON, Canada'),(226,1,19,'ORD-120-0098','PENDING','Consumer Goods',23554.00,7,2566.00,'2026-12-31','2027-01-03','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','375 International Park, Newnan, GA 30265-6400, USA','225 Ontario Street, St. Catharines, ON, Canada'),(227,1,20,'ORD-120-0099','PENDING','Plastic Products',25427.00,10,2883.00,'2027-01-01','2027-01-05','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','One Applied Plaza, Cleveland, OH 44115, USA','2010 Winston Park Drive, Oakville, ON, Canada'),(228,1,21,'ORD-120-0100','PENDING','Electronics',27300.00,13,3200.00,'2026-12-13','2026-12-14','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','50-60 Hanover Road, Florham Park, NJ 07932, USA','500 Welham Road, Barrie, ON, Canada'),(229,1,22,'ORD-120-0101','PENDING','Automotive Parts',29173.00,16,3517.00,'2026-12-14','2026-12-16','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','Suite 400, 145 King Street East, Toronto, ON M5C 2Y7, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(230,1,23,'ORD-120-0102','PENDING','Furniture',31046.00,19,3834.00,'2026-12-15','2026-12-18','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','132 Commerce Park Drive, Unit 620, Barrie, ON L4N 9P6, Canada','860 Salem Street, Groveland, MA 01834, USA'),(231,1,24,'ORD-120-0103','PENDING','Industrial Machinery',32919.00,22,4151.00,'2026-12-16','2026-12-20','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','2010 Winston Park Drive, Suite 301, Oakville, ON L6H 5R7, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(232,1,25,'ORD-120-0104','PENDING','Packaged Food',34792.00,1,4468.00,'2026-12-17','2026-12-18','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','702 46th Street East, Saskatoon, SK, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(233,1,26,'ORD-120-0105','PENDING','Medical Supplies',36665.00,4,4785.00,'2026-12-18','2026-12-20','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','4653 Chemin St-Anicet, La Baie, QC G7B 0J4, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(234,1,27,'ORD-120-0106','PENDING','Textiles',38538.00,7,5102.00,'2026-12-19','2026-12-22','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','19110 24th Avenue, Suite 110, Surrey, BC V3Z 3S9, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(235,1,28,'ORD-120-0107','PENDING','Construction Materials',40411.00,10,5419.00,'2026-12-20','2026-12-24','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','22 Government Road East, PO Box 790, Kirkland Lake, ON, Canada','860 Salem Street, Groveland, MA 01834, USA'),(236,1,29,'ORD-120-0108','PENDING','Consumer Goods',42284.00,13,5736.00,'2026-12-21','2026-12-22','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','200-10091 Shellbridge Way, Richmond, BC V6X 3C6, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(237,1,30,'ORD-120-0109','PENDING','Plastic Products',10157.00,16,6053.00,'2026-12-22','2026-12-24','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','225 Ontario Street, St. Catharines, ON L2R 7B6, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(238,1,31,'ORD-120-0110','PENDING','Electronics',12030.00,19,6370.00,'2026-12-23','2026-12-26','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','Suite 800, 25 York Street, Toronto, ON M5J 2V5, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(239,1,32,'ORD-120-0111','PENDING','Automotive Parts',13903.00,22,1687.00,'2026-12-24','2026-12-28','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','250 Karl Clark Road, Edmonton, AB T6N 1E4, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(240,1,33,'ORD-120-0112','PENDING','Furniture',15776.00,1,2004.00,'2026-12-25','2026-12-26','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','720 Tupper Street, Hawkesbury, ON K6A 3H2, Canada','860 Salem Street, Groveland, MA 01834, USA'),(241,1,34,'ORD-120-0113','PENDING','Industrial Machinery',17649.00,4,2321.00,'2026-12-26','2026-12-28','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','930 Arvin Avenue, Stoney Creek, ON, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(242,1,35,'ORD-120-0114','PENDING','Packaged Food',19522.00,7,2638.00,'2026-12-27','2026-12-30','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','5205 Tomken Road, Mississauga, ON L4W 3N8, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(243,1,36,'ORD-120-0115','PENDING','Medical Supplies',21395.00,10,2955.00,'2026-12-28','2027-01-01','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','87 Magill Street, Sudbury, ON P3Y 1K6, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA'),(244,1,37,'ORD-120-0116','PENDING','Textiles',23268.00,13,3272.00,'2026-12-29','2026-12-30','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','203-8291 92nd Street, Delta, BC, Canada','2550 Blankenbaker Parkway, Louisville, KY 40299, USA'),(245,1,38,'ORD-120-0117','PENDING','Construction Materials',25141.00,16,3589.00,'2026-12-30','2027-01-01','FTL - REEFER','2026-12-12 12:38:02','2026-12-12 12:44:56','500 Welham Road, Barrie, ON, Canada','860 Salem Street, Groveland, MA 01834, USA'),(246,1,39,'ORD-120-0118','PENDING','Consumer Goods',27014.00,19,3906.00,'2026-12-31','2027-01-03','FTL - FLATBED','2026-12-12 12:38:02','2026-12-12 12:44:56','14240 29A Avenue, Surrey, BC V4P 2H6, Canada','7114 Harry Hines Blvd, Dallas, TX 75235, USA'),(247,1,40,'ORD-120-0119','PENDING','Plastic Products',28887.00,22,4223.00,'2027-01-01','2027-01-05','Appointment required','2026-12-12 12:38:02','2026-12-12 12:44:56','1630 Drew Road, Mississauga, ON L5S 1J6, Canada','50751 E Russell Schmidt, Chesterfield, MI 48051, USA'),(248,1,41,'ORD-120-0120','PENDING','Electronics',30760.00,1,4540.00,'2026-12-13','2026-12-14','FTL - DRY VAN','2026-12-12 12:38:02','2026-12-12 12:44:56','40 Upton Road, Toronto, ON M1L 2B9, Canada','3526 N Elston Avenue, Chicago, IL 60618, USA');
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
  `tracking_number` varchar(40) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_shipments_tracking_number` (`tracking_number`),
  KEY `company_id` (`company_id`),
  KEY `order_id` (`order_id`),
  KEY `dispatch_id` (`dispatch_id`),
  CONSTRAINT `shipments_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `companies` (`id`),
  CONSTRAINT `shipments_ibfk_2` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `shipments_ibfk_3` FOREIGN KEY (`dispatch_id`) REFERENCES `dispatches` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipments`
--

LOCK TABLES `shipments` WRITE;
/*!40000 ALTER TABLE `shipments` DISABLE KEYS */;
INSERT INTO `shipments` VALUES (1,1,148,2,'DELIVERED','2026-12-14 18:30:00','2026-12-12 13:39:51','TP-00000002'),(2,1,168,3,'IN_TRANSIT','2026-12-14 18:30:00','2026-12-12 14:09:36','TP-00000003'),(3,1,188,4,'ASSIGNED','2026-12-14 18:30:00','2026-12-12 14:09:51','TP-00000004'),(4,1,208,5,'ASSIGNED','2026-12-14 18:30:00','2026-12-12 14:09:57','TP-00000005'),(5,1,228,6,'ASSIGNED','2026-12-14 18:30:00','2026-12-12 14:10:03','TP-00000006'),(6,1,248,7,'ASSIGNED','2026-12-14 18:30:00','2026-12-12 14:10:07','TP-00000007');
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
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tracking_events`
--

LOCK TABLES `tracking_events` WRITE;
/*!40000 ALTER TABLE `tracking_events` DISABLE KEYS */;
INSERT INTO `tracking_events` VALUES (1,1,'DISPATCH_ASSIGNED','50-60 Hanover Road, Florham Park, NJ 07932, USA','2026-12-12 13:39:52','Shipment created and dispatch assigned.'),(2,1,'IN_TRANSIT',NULL,'2026-12-12 13:44:51','Shipment status updated to IN_TRANSIT.'),(3,1,'DELIVERED',NULL,'2026-12-12 13:46:38','Shipment status updated to DELIVERED.'),(4,2,'DISPATCH_ASSIGNED','40 Upton Road, Toronto, ON M1L 2B9, Canada','2026-12-12 14:09:36','Shipment created and dispatch assigned.'),(5,3,'DISPATCH_ASSIGNED','50-60 Hanover Road, Florham Park, NJ 07932, USA','2026-12-12 14:09:51','Shipment created and dispatch assigned.'),(6,4,'DISPATCH_ASSIGNED','40 Upton Road, Toronto, ON M1L 2B9, Canada','2026-12-12 14:09:57','Shipment created and dispatch assigned.'),(7,5,'DISPATCH_ASSIGNED','50-60 Hanover Road, Florham Park, NJ 07932, USA','2026-12-12 14:10:04','Shipment created and dispatch assigned.'),(8,6,'DISPATCH_ASSIGNED','40 Upton Road, Toronto, ON M1L 2B9, Canada','2026-12-12 14:10:08','Shipment created and dispatch assigned.'),(9,2,'IN_TRANSIT',NULL,'2026-12-12 14:12:39','Shipment status updated to IN_TRANSIT.');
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
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trailers`
--

LOCK TABLES `trailers` WRITE;
/*!40000 ALTER TABLE `trailers` DISABLE KEYS */;
INSERT INTO `trailers` VALUES (1,1,'TR-1001','DRY_VAN','TR-1001',53000.00,'IN_USE','2026-12-10 11:58:10'),(2,1,'TR-1002','DRY_VAN','TEST-TR-1002',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(3,1,'TR-1003','DRY_VAN','TEST-TR-1003',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(4,1,'TR-1004','DRY_VAN','TEST-TR-1004',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(5,1,'TR-1005','DRY_VAN','TEST-TR-1005',53000.00,'IN_USE','2026-12-10 12:19:34'),(6,1,'TR-1006','DRY_VAN','TEST-TR-1006',53000.00,'IN_USE','2026-12-10 12:19:34'),(7,1,'TR-1007','DRY_VAN','TEST-TR-1007',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(8,1,'TR-1008','DRY_VAN','TEST-TR-1008',53000.00,'MAINTENANCE','2026-12-10 12:19:34'),(9,1,'TR-1009','DRY_VAN','TEST-TR-1009',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(10,1,'TR-1010','DRY_VAN','TEST-TR-1010',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(11,1,'TR-1011','DRY_VAN','TEST-TR-1011',53000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(12,1,'TR-1012','DRY_VAN','TEST-TR-1012',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(13,1,'TR-1013','DRY_VAN','TEST-TR-1013',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(14,1,'TR-1014','DRY_VAN','TEST-TR-1014',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(15,1,'TR-1015','DRY_VAN','TEST-TR-1015',53000.00,'AVAILABLE','2026-12-10 12:19:34'),(16,1,'TR-1016','REEFER','TEST-TR-1016',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(17,1,'TR-1017','REEFER','TEST-TR-1017',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(18,1,'TR-1018','REEFER','TEST-TR-1018',44000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(19,1,'TR-1019','REEFER','TEST-TR-1019',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(20,1,'TR-1020','REEFER','TEST-TR-1020',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(21,1,'TR-1021','REEFER','TEST-TR-1021',44000.00,'MAINTENANCE','2026-12-10 12:19:34'),(22,1,'TR-1022','REEFER','TEST-TR-1022',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(23,1,'TR-1023','REEFER','TEST-TR-1023',44000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(24,1,'TR-1024','REEFER','TEST-TR-1024',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(25,1,'TR-1025','REEFER','TEST-TR-1025',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(26,1,'TR-1026','REEFER','TEST-TR-1026',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(27,1,'TR-1027','REEFER','TEST-TR-1027',44000.00,'AVAILABLE','2026-12-10 12:19:34'),(28,1,'TR-1028','FLATBED','TEST-TR-1028',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(29,1,'TR-1029','FLATBED','TEST-TR-1029',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(30,1,'TR-1030','FLATBED','TEST-TR-1030',48000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(31,1,'TR-1031','FLATBED','TEST-TR-1031',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(32,1,'TR-1032','FLATBED','TEST-TR-1032',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(33,1,'TR-1033','FLATBED','TEST-TR-1033',48000.00,'MAINTENANCE','2026-12-10 12:19:34'),(34,1,'TR-1034','FLATBED','TEST-TR-1034',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(35,1,'TR-1035','FLATBED','TEST-TR-1035',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(36,1,'TR-1036','STEP_DECK','TEST-TR-1036',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(37,1,'TR-1037','STEP_DECK','TEST-TR-1037',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(38,1,'TR-1038','STEP_DECK','TEST-TR-1038',48000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(39,1,'TR-1039','STEP_DECK','TEST-TR-1039',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(40,1,'TR-1040','STEP_DECK','TEST-TR-1040',48000.00,'AVAILABLE','2026-12-10 12:19:34'),(41,1,'TR-1041','TANKER','TEST-TR-1041',9000.00,'AVAILABLE','2026-12-10 12:19:34'),(42,1,'TR-1042','TANKER','TEST-TR-1042',9000.00,'AVAILABLE','2026-12-10 12:19:34'),(43,1,'TR-1043','TANKER','TEST-TR-1043',9000.00,'IN_TRANSIT','2026-12-10 12:19:34'),(44,1,'TR-1044','TANKER','TEST-TR-1044',9000.00,'AVAILABLE','2026-12-10 12:19:34'),(45,1,'TR-1045','TANKER','TEST-TR-1045',9000.00,'MAINTENANCE','2026-12-10 12:19:34'),(46,1,'TR-1046','LOWBOY','TEST-TR-1046',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(47,1,'TR-1047','LOWBOY','TEST-TR-1047',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(48,1,'TR-1048','DRY_VAN','TEST-TR-1048',80000.00,'IN_USE','2026-12-10 12:19:34'),(49,1,'TR-1049','LOWBOY','TEST-TR-1049',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(50,1,'TR-1050','LOWBOY','TEST-TR-1050',80000.00,'AVAILABLE','2026-12-10 12:19:34'),(51,1,'TR-1051','DRY_VAN','TEST-TR-1051',53000.00,'IN_USE','2026-12-12 14:07:23'),(52,1,'TR-1052','DRY_VAN','TEST-TR-1052',53000.00,'IN_USE','2026-12-12 14:07:23'),(53,1,'TR-1053','DRY_VAN','TEST-TR-1053',53000.00,'IN_USE','2026-12-12 14:07:23'),(54,1,'TR-1054','REEFER','TEST-TR-1054',44000.00,'AVAILABLE','2026-12-12 14:07:23'),(55,1,'TR-1055','REEFER','TEST-TR-1055',44000.00,'AVAILABLE','2026-12-12 14:07:23'),(56,1,'TR-1056','REEFER','TEST-TR-1056',44000.00,'AVAILABLE','2026-12-12 14:07:23'),(57,1,'TR-1057','FLATBED','TEST-TR-1057',48000.00,'AVAILABLE','2026-12-12 14:07:23'),(58,1,'TR-1058','FLATBED','TEST-TR-1058',48000.00,'AVAILABLE','2026-12-12 14:07:23'),(59,1,'TR-1059','FLATBED','TEST-TR-1059',48000.00,'AVAILABLE','2026-12-12 14:07:23'),(60,1,'TR-1060','STEP_DECK','TEST-TR-1060',48000.00,'AVAILABLE','2026-12-12 14:07:23'),(61,1,'TR-1061','STEP_DECK','TEST-TR-1061',48000.00,'AVAILABLE','2026-12-12 14:07:23'),(62,1,'TR-1062','TANKER','TEST-TR-1062',9000.00,'AVAILABLE','2026-12-12 14:07:23'),(63,1,'TR-1063','TANKER','TEST-TR-1063',9000.00,'AVAILABLE','2026-12-12 14:07:23'),(64,1,'TR-1064','LOWBOY','TEST-TR-1064',80000.00,'AVAILABLE','2026-12-12 14:07:23'),(65,1,'TR-1065','LOWBOY','TEST-TR-1065',80000.00,'AVAILABLE','2026-12-12 14:07:23');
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
) ENGINE=InnoDB AUTO_INCREMENT=77 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trucks`
--

LOCK TABLES `trucks` WRITE;
/*!40000 ALTER TABLE `trucks` DISABLE KEYS */;
INSERT INTO `trucks` VALUES (1,1,'TRK-1001','1HTMMMML1NH123451','International','LT625',2022,'ON-TRK-1001',185000,'AVAILABLE','2026-12-10 12:00:08'),(2,8,'TRK-1001','1HTMMMML1NH123451','International','LT625',2022,'ON-TRK-1001',185000,'AVAILABLE','2026-12-10 12:03:35'),(3,8,'TRK-1002','1FUJGLDR5NL123452','Freightliner','Cascadia',2022,'ON-TRK-1002',210500,'AVAILABLE','2026-12-10 12:03:35'),(4,8,'TRK-1003','1XKYD49X8NJ123453','Kenworth','T680',2021,'ON-TRK-1003',245000,'AVAILABLE','2026-12-10 12:03:35'),(5,8,'TRK-1004','4V4NC9EH5MN123454','Volvo','VNL 760',2021,'QC-TRK-1004',265000,'AVAILABLE','2026-12-10 12:03:35'),(6,8,'TRK-1005','3HSDZAPR7NN123455','International','LT',2022,'QC-TRK-1005',178000,'AVAILABLE','2026-12-10 12:03:35'),(7,8,'TRK-1006','1M1AN4GY8MM123456','Mack','Anthem',2021,'ON-TRK-1006',290000,'IN_TRANSIT','2026-12-10 12:03:35'),(8,8,'TRK-1007','1XKYDP9X5PJ123457','Kenworth','T680',2023,'NY-TRK-1007',95000,'IN_TRANSIT','2026-12-10 12:03:35'),(9,8,'TRK-1008','1FUJGLDR2PL123458','Freightliner','Cascadia',2023,'NY-TRK-1008',112000,'IN_TRANSIT','2026-12-10 12:03:35'),(10,8,'TRK-1009','4V4NC9EH8PN123459','Volvo','VNL 860',2023,'MI-TRK-1009',88000,'IN_TRANSIT','2026-12-10 12:03:35'),(11,8,'TRK-1010','1HTMMMML7PH123460','International','LT625',2023,'MI-TRK-1010',105000,'IN_TRANSIT','2026-12-10 12:03:35'),(12,8,'TRK-1011','1XKYD49X2RN123461','Kenworth','T680',2024,'TX-TRK-1011',45000,'AVAILABLE','2026-12-10 12:03:35'),(13,8,'TRK-1012','1FUJGLDR9RN123462','Freightliner','Cascadia',2024,'TX-TRK-1012',52000,'AVAILABLE','2026-12-10 12:03:35'),(14,8,'TRK-1013','3AKJHHDR6RS123463','Freightliner','Cascadia',2024,'CA-TRK-1013',38000,'AVAILABLE','2026-12-10 12:03:35'),(15,8,'TRK-1014','4V4NC9EH2RN123464','Volvo','VNL 760',2024,'CA-TRK-1014',41000,'MAINTENANCE','2026-12-10 12:03:35'),(16,8,'TRK-1015','1M1AN4GY5RN123465','Mack','Anthem',2024,'BC-TRK-1015',32000,'AVAILABLE','2026-12-10 12:03:35'),(17,8,'TRK-1001','1HTMMMML1NH123451','International','LT625',2022,'ON-TRK-1001',185000,'AVAILABLE','2026-12-10 12:04:42'),(18,8,'TRK-1002','1FUJGLDR5NL123452','Freightliner','Cascadia',2022,'ON-TRK-1002',210500,'AVAILABLE','2026-12-10 12:04:42'),(19,8,'TRK-1003','1XKYD49X8NJ123453','Kenworth','T680',2021,'ON-TRK-1003',245000,'AVAILABLE','2026-12-10 12:04:42'),(20,8,'TRK-1004','4V4NC9EH5MN123454','Volvo','VNL 760',2021,'QC-TRK-1004',265000,'AVAILABLE','2026-12-10 12:04:42'),(21,8,'TRK-1005','3HSDZAPR7NN123455','International','LT',2022,'QC-TRK-1005',178000,'AVAILABLE','2026-12-10 12:04:42'),(22,8,'TRK-1006','1M1AN4GY8MM123456','Mack','Anthem',2021,'ON-TRK-1006',290000,'IN_TRANSIT','2026-12-10 12:04:42'),(23,8,'TRK-1007','1XKYDP9X5PJ123457','Kenworth','T680',2023,'NY-TRK-1007',95000,'IN_TRANSIT','2026-12-10 12:04:42'),(24,8,'TRK-1008','1FUJGLDR2PL123458','Freightliner','Cascadia',2023,'NY-TRK-1008',112000,'IN_TRANSIT','2026-12-10 12:04:42'),(25,8,'TRK-1009','4V4NC9EH8PN123459','Volvo','VNL 860',2023,'MI-TRK-1009',88000,'IN_TRANSIT','2026-12-10 12:04:42'),(26,8,'TRK-1010','1HTMMMML7PH123460','International','LT625',2023,'MI-TRK-1010',105000,'IN_TRANSIT','2026-12-10 12:04:42'),(27,8,'TRK-1011','1XKYD49X2RN123461','Kenworth','T680',2024,'TX-TRK-1011',45000,'AVAILABLE','2026-12-10 12:04:42'),(28,8,'TRK-1012','1FUJGLDR9RN123462','Freightliner','Cascadia',2024,'TX-TRK-1012',52000,'AVAILABLE','2026-12-10 12:04:42'),(29,8,'TRK-1013','3AKJHHDR6RS123463','Freightliner','Cascadia',2024,'CA-TRK-1013',38000,'AVAILABLE','2026-12-10 12:04:42'),(30,8,'TRK-1014','4V4NC9EH2RN123464','Volvo','VNL 760',2024,'CA-TRK-1014',41000,'MAINTENANCE','2026-12-10 12:04:42'),(31,8,'TRK-1015','1M1AN4GY5RN123465','Mack','Anthem',2024,'BC-TRK-1015',32000,'AVAILABLE','2026-12-10 12:04:42'),(32,1,'TRK-1002','1FUJGLDR5NL123452','Freightliner','Cascadia',2022,'ON-TRK-1002',210500,'IN_USE','2026-12-10 12:16:00'),(33,1,'TRK-1003','1XKYD49X8NJ123453','Kenworth','T680',2021,'ON-TRK-1003',245000,'IN_USE','2026-12-10 12:16:00'),(34,1,'TRK-1004','4V4NC9EH5MN123454','Volvo','VNL 760',2021,'QC-TRK-1004',265000,'IN_USE','2026-12-10 12:16:00'),(35,1,'TRK-1005','3HSDZAPR7NN123455','International','LT',2022,'QC-TRK-1005',178000,'IN_USE','2026-12-10 12:16:00'),(36,1,'TRK-1006','1M1AN4GY8MM123456','Mack','Anthem',2021,'ON-TRK-1006',290000,'IN_TRANSIT','2026-12-10 12:16:00'),(37,1,'TRK-1007','1XKYDP9X5PJ123457','Kenworth','T680',2023,'NY-TRK-1007',95000,'IN_TRANSIT','2026-12-10 12:16:00'),(38,1,'TRK-1008','1FUJGLDR2PL123458','Freightliner','Cascadia',2023,'NY-TRK-1008',112000,'IN_TRANSIT','2026-12-10 12:16:00'),(39,1,'TRK-1009','4V4NC9EH8PN123459','Volvo','VNL 860',2023,'MI-TRK-1009',88000,'IN_TRANSIT','2026-12-10 12:16:00'),(40,1,'TRK-1010','1HTMMMML7PH123460','International','LT625',2023,'MI-TRK-1010',105000,'IN_TRANSIT','2026-12-10 12:16:00'),(41,1,'TRK-1011','1XKYD49X2RN123461','Kenworth','T680',2024,'TX-TRK-1011',45000,'IN_USE','2026-12-10 12:16:00'),(42,1,'TRK-1012','1FUJGLDR9RN123462','Freightliner','Cascadia',2024,'TX-TRK-1012',52000,'AVAILABLE','2026-12-10 12:16:00'),(43,1,'TRK-1013','3AKJHHDR6RS123463','Freightliner','Cascadia',2024,'CA-TRK-1013',38000,'AVAILABLE','2026-12-10 12:16:00'),(44,1,'TRK-1014','4V4NC9EH2RN123464','Volvo','VNL 760',2024,'CA-TRK-1014',41000,'MAINTENANCE','2026-12-10 12:16:00'),(45,1,'TRK-1015','1M1AN4GY5RN123465','Mack','Anthem',2024,'BC-TRK-1015',32000,'AVAILABLE','2026-12-10 12:16:00'),(47,1,'TRK-1016','1FTFW1E50PFA01016','Ford','F-150',2023,'ON-TRK-1016',85000,'AVAILABLE','2026-12-10 12:16:00'),(48,1,'TRK-1017','1FTFW1E50PFA01017','Ford','F-150',2022,'ON-TRK-1017',112000,'AVAILABLE','2026-12-10 12:16:00'),(49,1,'TRK-1018','1HTMMMML1NH123418','International','LT625',2023,'ON-TRK-1018',76000,'IN_TRANSIT','2026-12-10 12:16:00'),(50,1,'TRK-1019','1HTMMMML1NH123419','International','LT625',2021,'ON-TRK-1019',245000,'AVAILABLE','2026-12-10 12:16:00'),(51,1,'TRK-1020','1FUJGLDR5PL123420','Freightliner','Cascadia',2023,'ON-TRK-1020',68000,'AVAILABLE','2026-12-10 12:16:00'),(52,1,'TRK-1021','1FUJGLDR5PL123421','Freightliner','Cascadia',2022,'ON-TRK-1021',156000,'IN_TRANSIT','2026-12-10 12:16:00'),(53,1,'TRK-1022','1M1AN4GY5PM123422','Mack','Anthem',2023,'ON-TRK-1022',92000,'AVAILABLE','2026-12-10 12:16:00'),(54,1,'TRK-1023','1M1AN4GY5PM123423','Mack','Anthem',2021,'ON-TRK-1023',278000,'MAINTENANCE','2026-12-10 12:16:00'),(55,1,'TRK-1024','4V4NC9EH5PN123424','Volvo','VNL 760',2023,'ON-TRK-1024',54000,'AVAILABLE','2026-12-10 12:16:00'),(56,1,'TRK-1025','4V4NC9EH5PN123425','Volvo','VNL 760',2022,'ON-TRK-1025',138000,'IN_TRANSIT','2026-12-10 12:16:00'),(57,1,'TRK-1026','1XKYD49X5PJ123426','Kenworth','T680',2023,'ON-TRK-1026',72000,'AVAILABLE','2026-12-10 12:16:00'),(58,1,'TRK-1027','1XKYD49X5PJ123427','Kenworth','T680',2021,'ON-TRK-1027',310000,'AVAILABLE','2026-12-10 12:16:00'),(59,1,'TRK-1028','3HSDZAPR5PN123428','International','RH Series',2023,'ON-TRK-1028',61000,'IN_TRANSIT','2026-12-10 12:16:00'),(60,1,'TRK-1029','3HSDZAPR5PN123429','International','RH Series',2022,'ON-TRK-1029',145000,'AVAILABLE','2026-12-10 12:16:00'),(61,1,'TRK-1030','1XPBDP9X5PD123430','Peterbilt','579',2023,'ON-TRK-1030',49000,'AVAILABLE','2026-12-10 12:16:00'),(62,1,'TRK-1031','TEST-TRK-1031','Freightliner','Cascadia',2023,'TX-TRK-1031',125000,'AVAILABLE','2026-12-12 14:07:17'),(63,1,'TRK-1032','TEST-TRK-1032','Volvo','VNL 760',2024,'TX-TRK-1032',98000,'AVAILABLE','2026-12-12 14:07:17'),(64,1,'TRK-1033','TEST-TRK-1033','Kenworth','T680',2023,'ON-TRK-1033',142000,'AVAILABLE','2026-12-12 14:07:17'),(65,1,'TRK-1034','TEST-TRK-1034','International','LT625',2024,'ON-TRK-1034',87000,'AVAILABLE','2026-12-12 14:07:17'),(66,1,'TRK-1035','TEST-TRK-1035','Peterbilt','579',2022,'MI-TRK-1035',186000,'AVAILABLE','2026-12-12 14:07:17'),(67,1,'TRK-1036','TEST-TRK-1036','Mack','Anthem',2023,'NY-TRK-1036',134000,'AVAILABLE','2026-12-12 14:07:17'),(68,1,'TRK-1037','TEST-TRK-1037','Freightliner','Cascadia',2024,'CA-TRK-1037',76000,'AVAILABLE','2026-12-12 14:07:17'),(69,1,'TRK-1038','TEST-TRK-1038','Volvo','VNL 860',2023,'IL-TRK-1038',119000,'AVAILABLE','2026-12-12 14:07:17'),(70,1,'TRK-1039','TEST-TRK-1039','Kenworth','T680',2024,'OH-TRK-1039',68000,'AVAILABLE','2026-12-12 14:07:17'),(71,1,'TRK-1040','TEST-TRK-1040','International','RH Series',2022,'PA-TRK-1040',205000,'AVAILABLE','2026-12-12 14:07:17'),(72,1,'TRK-1041','TEST-TRK-1041','Peterbilt','579',2024,'QC-TRK-1041',72000,'AVAILABLE','2026-12-12 14:07:17'),(73,1,'TRK-1042','TEST-TRK-1042','Freightliner','Cascadia',2023,'BC-TRK-1042',116000,'AVAILABLE','2026-12-12 14:07:17'),(74,1,'TRK-1043','TEST-TRK-1043','Volvo','VNL 760',2022,'WA-TRK-1043',198000,'AVAILABLE','2026-12-12 14:07:17'),(75,1,'TRK-1044','TEST-TRK-1044','Mack','Anthem',2024,'GA-TRK-1044',64000,'AVAILABLE','2026-12-12 14:07:17'),(76,1,'TRK-1045','TEST-TRK-1045','Kenworth','T680',2023,'AB-TRK-1045',109000,'AVAILABLE','2026-12-12 14:07:17');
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

-- Dump completed on 2026-12-12 16:02:24
