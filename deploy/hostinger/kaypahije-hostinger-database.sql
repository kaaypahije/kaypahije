-- MySQL dump 10.13  Distrib 8.0.39, for Win64 (x86_64)
--
-- FULL BACKUP FOR A FRESH INSTALL ONLY.
-- Do not import this file into an existing live database because it drops and recreates tables.
-- Host: 127.0.0.1    Database: kaypahije
-- ------------------------------------------------------
-- Server version	8.0.39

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
-- Table structure for table `business_gallery`
--

DROP TABLE IF EXISTS `business_gallery`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `business_gallery` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `business_id` int unsigned NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `business_id` (`business_id`),
  CONSTRAINT `business_gallery_ibfk_1` FOREIGN KEY (`business_id`) REFERENCES `businesses` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `business_gallery`
--

LOCK TABLES `business_gallery` WRITE;
/*!40000 ALTER TABLE `business_gallery` DISABLE KEYS */;
/*!40000 ALTER TABLE `business_gallery` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `businesses`
--

DROP TABLE IF EXISTS `businesses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `businesses` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `category_id` int unsigned NOT NULL,
  `subcategory_id` int unsigned NOT NULL,
  `business_name` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `banner` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mobile` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `whatsapp` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `website` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `area` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `state` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pincode` varchar(12) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `map_link` text COLLATE utf8mb4_unicode_ci,
  `latitude` decimal(11,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `services` text COLLATE utf8mb4_unicode_ci,
  `opening_time` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `closing_time` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  `verified` tinyint(1) NOT NULL DEFAULT '0',
  `status` enum('active','inactive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `seo_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `seo_description` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `price_label` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_code` varchar(80) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `trending` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `businesses_category_id` (`category_id`),
  KEY `businesses_subcategory_id` (`subcategory_id`),
  KEY `businesses_city` (`city`),
  KEY `businesses_status` (`status`),
  CONSTRAINT `businesses_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `businesses_ibfk_2` FOREIGN KEY (`subcategory_id`) REFERENCES `subcategories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `businesses`
--

LOCK TABLES `businesses` WRITE;
/*!40000 ALTER TABLE `businesses` DISABLE KEYS */;
INSERT INTO `businesses` VALUES (1,3,28,'Ananya Cardiac & Multispeciality Hospital','ananya-hospital','https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=70','+919096290703','919096290703',NULL,NULL,'Station Road, Hedgewar Marg, Doctor Lane, Parbhani - 431401','Station Road','Parbhani','Maharashtra','431401','https://www.google.com/maps/place/Ananya+Hospital/@19.2606786,76.7704278,17z/data=!4m6!3m5!1s0x3bd0196be586c43b:0x3d77fcb387e0ee16!8m2!3d19.2606786!4d76.7730027!16s%2Fg%2F11j2chf39_',NULL,NULL,'I.C.U. and 24x7 emergency services with advanced cardiac diagnosis, treatment, stroke and neuro care.','[\"I.C.U.\",\"24x7 Emergency\",\"Cardiac Care\"]','09:00','21:00',1,1,'active','Ananya Cardiac & Multispeciality Hospital','I.C.U. and 24x7 emergency services with advanced cardiac diagnosis, treatment, stroke and neuro care.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(2,1,1,'Spice Garden Restaurant','spice-garden-restaurant','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70','+919876543211','919876543211',NULL,NULL,'FC Road, Shivajinagar, Pune','FC Road','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Spice%20Garden%20Restaurant%2C%20FC%20Road%2C%20Shivajinagar%2C%20Pune',NULL,NULL,'Authentic Maharashtrian and North Indian cuisine in a warm modern setting.','[\"Family\",\"Veg & Non-Veg\",\"AC\"]','09:00','21:00',1,1,'active','Spice Garden Restaurant','Authentic Maharashtrian and North Indian cuisine in a warm modern setting.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(3,2,2,'Luxe Stay Boutique Hotel','luxe-stay-boutique-hotel','https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=70','+919876543212','919876543212',NULL,NULL,'Calangute Beach Road, Goa','Calangute Beach Road','Goa','Goa',NULL,'https://www.google.com/maps/search/?api=1&query=Luxe%20Stay%20Boutique%20Hotel%2C%20Calangute%20Beach%20Road%2C%20Goa',NULL,NULL,'Beachfront rooms with infinity pool and rooftop bar.','[\"Pool\",\"Bar\",\"Wi-Fi\"]','09:00','21:00',1,1,'active','Luxe Stay Boutique Hotel','Beachfront rooms with infinity pool and rooftop bar.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(4,4,4,'Bright Future Academy','bright-future-academy','https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=70','+919876543214','919876543214',NULL,NULL,'Kothrud, Pune','Kothrud','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Bright%20Future%20Academy%2C%20Kothrud%2C%20Pune',NULL,NULL,'Coaching for JEE, NEET, MHT-CET with expert faculty.','[\"JEE\",\"NEET\",\"Foundation\"]','09:00','21:00',0,1,'active','Bright Future Academy','Coaching for JEE, NEET, MHT-CET with expert faculty.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(5,5,5,'TechZone Electronics','techzone-electronics','https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=70','+919876543215','919876543215',NULL,NULL,'Lamington Road, Mumbai','Lamington Road','Mumbai','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=TechZone%20Electronics%2C%20Lamington%20Road%2C%20Mumbai',NULL,NULL,'Latest mobiles, laptops & home appliances with EMI.','[\"EMI\",\"Warranty\",\"Delivery\"]','09:00','21:00',0,0,'active','TechZone Electronics','Latest mobiles, laptops & home appliances with EMI.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(6,6,6,'Vogue Fashion Studio','vogue-fashion-studio','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=70','+919876543216','919876543216',NULL,NULL,'Connaught Place, Delhi','Connaught Place','Delhi','Delhi',NULL,'https://www.google.com/maps/search/?api=1&query=Vogue%20Fashion%20Studio%2C%20Connaught%20Place%2C%20Delhi',NULL,NULL,'Designer ethnic & western wear for men and women.','[\"Designer\",\"Bridal\",\"Custom\"]','09:00','21:00',0,0,'active','Vogue Fashion Studio','Designer ethnic & western wear for men and women.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(7,7,7,'Speed Motors','speed-motors','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=70','+919876543217','919876543217',NULL,NULL,'Hadapsar, Pune','Hadapsar','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Speed%20Motors%2C%20Hadapsar%2C%20Pune',NULL,NULL,'Authorized multi-brand car service & accessories.','[\"Service\",\"Accessories\",\"Pickup\"]','09:00','21:00',0,0,'active','Speed Motors','Authorized multi-brand car service & accessories.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(8,8,8,'Swift Packers & Movers','swift-packers-movers','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=70','+919876543218','919876543218',NULL,NULL,'HSR Layout, Bengaluru','HSR Layout','Bengaluru','Karnataka',NULL,'https://www.google.com/maps/search/?api=1&query=Swift%20Packers%20%26%20Movers%2C%20HSR%20Layout%2C%20Bengaluru',NULL,NULL,'Safe home & office relocation across India.','[\"Local\",\"Domestic\",\"Insured\"]','09:00','21:00',0,1,'active','Swift Packers & Movers','Safe home & office relocation across India.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(9,9,9,'Glow Beauty Salon & Spa','glow-beauty-salon-spa','https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=70','+919876543219','919876543219',NULL,NULL,'Bandra West, Mumbai','Bandra West','Mumbai','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Glow%20Beauty%20Salon%20%26%20Spa%2C%20Bandra%20West%2C%20Mumbai',NULL,NULL,'Hair, skin, bridal makeup & spa packages.','[\"Bridal\",\"Spa\",\"Unisex\"]','09:00','21:00',1,0,'active','Glow Beauty Salon & Spa','Hair, skin, bridal makeup & spa packages.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(10,10,10,'HomeFix Services','homefix-services','https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=70','+919876543220','919876543220',NULL,NULL,'Wakad, Pune','Wakad','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=HomeFix%20Services%2C%20Wakad%2C%20Pune',NULL,NULL,'Plumbing, electrical, AC repair & deep cleaning.','[\"24x7\",\"Verified Pros\"]','09:00','21:00',0,0,'active','HomeFix Services','Plumbing, electrical, AC repair & deep cleaning.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(11,11,11,'IronCore Gym & Fitness','ironcore-gym-fitness','https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=70','+919876543221','919876543221',NULL,NULL,'Saket, Delhi','Saket','Delhi','Delhi',NULL,'https://www.google.com/maps/search/?api=1&query=IronCore%20Gym%20%26%20Fitness%2C%20Saket%2C%20Delhi',NULL,NULL,'Strength, cardio, CrossFit & certified trainers.','[\"Trainer\",\"Cardio\",\"Yoga\"]','09:00','21:00',0,0,'active','IronCore Gym & Fitness','Strength, cardio, CrossFit & certified trainers.','2026-05-29 16:20:31','2026-05-29 16:20:31',NULL,NULL,NULL,0),(12,18,18,'Green Basket Supermarket','ym-fresh-groceries','https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=70','+919812340101','919812340101',NULL,NULL,'Karve Nagar, Pune','Karve Nagar','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Green%20Basket%20Supermarket%2C%20Karve%20Nagar%2C%20Pune',NULL,NULL,'Fresh produce, dairy, staples, and household needs with quick doorstep delivery.','[\"Fresh Produce\",\"Daily Essentials\",\"Delivery\"]','09:00','21:00',1,1,'active','Green Basket Supermarket','Fresh produce, dairy, staples, and household needs with quick doorstep delivery.','2026-05-29 16:20:31','2026-06-03 16:03:42',99.00,'onwards',NULL,0),(13,19,19,'Urban Home Needs','ym-home-kitchen','https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=70','+919812340102','919812340102',NULL,NULL,'Kothrud, Pune','Kothrud','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Urban%20Home%20Needs%2C%20Kothrud%2C%20Pune',NULL,NULL,'Kitchen tools, storage jars, cleaning supplies, and daily utility products.','[\"Kitchenware\",\"Storage\",\"Cleaning\"]','09:00','21:00',1,1,'active','Urban Home Needs','Kitchen tools, storage jars, cleaning supplies, and daily utility products.','2026-05-29 16:20:31','2026-06-03 16:03:42',49.00,'onwards',NULL,0),(14,20,20,'Snack Street Foods','ym-snacks-beverages','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=70','+919812340103','919812340103',NULL,NULL,'Erandwane, Pune','Erandwane','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=Snack%20Street%20Foods%2C%20Erandwane%2C%20Pune',NULL,NULL,'Cookies, namkeen, juices, cold drinks, and ready-to-eat family packs.','[\"Quick Bites\",\"Cold Drinks\",\"Family Packs\"]','09:00','21:00',1,1,'active','Snack Street Foods','Cookies, namkeen, juices, cold drinks, and ready-to-eat family packs.','2026-05-29 16:20:31','2026-06-03 16:03:42',29.00,'onwards',NULL,0),(15,21,21,'GlowCare Beauty & Wellness','ym-personal-care','https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=70','https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=70','+919812340104','919812340104',NULL,NULL,'Deccan, Pune','Deccan','Pune','Maharashtra',NULL,'https://www.google.com/maps/search/?api=1&query=GlowCare%20Beauty%20%26%20Wellness%2C%20Deccan%2C%20Pune',NULL,NULL,'Skincare, grooming, hygiene, and wellness essentials from trusted brands.','[\"Skincare\",\"Grooming\",\"Wellness\"]','09:00','21:00',1,1,'active','GlowCare Beauty & Wellness','Skincare, grooming, hygiene, and wellness essentials from trusted brands.','2026-05-29 16:20:31','2026-06-03 16:03:42',149.00,'onwards',NULL,0);
/*!40000 ALTER TABLE `businesses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  `status` enum('active','inactive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Restaurants','restaurants',NULL,'Restaurants listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(2,'Hotels','hotels',NULL,'Hotels listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(3,'Hospitals','hospitals',NULL,'Hospitals listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(4,'Education','education',NULL,'Education listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(5,'Electronics','electronics',NULL,'Electronics listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(6,'Fashion','fashion',NULL,'Fashion listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(7,'Automobiles','automobiles',NULL,'Automobiles listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(8,'Packers & Movers','packers-and-movers',NULL,'Packers & Movers listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(9,'Beauty Salon','beauty-salon',NULL,'Beauty Salon listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(10,'Home Services','home-services',NULL,'Home Services listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(11,'Gym & Fitness','gym-and-fitness',NULL,'Gym & Fitness listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(12,'Interior Designers','interior-designers',NULL,'Interior Designers listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(13,'Event Management','event-management',NULL,'Event Management listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(14,'Digital Marketing','digital-marketing',NULL,'Digital Marketing listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(15,'Travel & Tourism','travel-and-tourism',NULL,'Travel & Tourism listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(16,'Vivah Services','vivah-services',NULL,'Vivah Services listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(17,'Construction Services','construction-services',NULL,'Construction Services listings',0,'active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(18,'Supermarket','supermarket',NULL,'Supermarket listings',0,'active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(19,'Home Essentials','home-essentials',NULL,'Home Essentials listings',0,'active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(20,'Snacks & Beverages','snacks-and-beverages',NULL,'Snacks & Beverages listings',0,'active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(21,'Personal Care','personal-care',NULL,'Personal Care listings',0,'active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(22,'Homemade Foods','homemade-foods',NULL,'Homemade Foods listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16'),(23,'Grocery','grocery',NULL,'Grocery listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16'),(24,'Gift Items','gift-items',NULL,'Gift Items listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16'),(25,'Wellness Products','wellness-products',NULL,'Wellness Products listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16'),(26,'Ayurvedic Products','ayurvedic-products',NULL,'Ayurvedic Products listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16'),(27,'Imitation Jewellery','imitation-jewellery',NULL,'Imitation Jewellery listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16'),(28,'Organic Foods','organic-foods',NULL,'Organic Foods listings for Yashaswini Mart',0,'active','2026-06-03 16:15:16','2026-06-03 16:15:16');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `site_settings`
--

DROP TABLE IF EXISTS `site_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `site_settings` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `hero_banner_primary` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_banner_secondary` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `hero_primary_badge` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_primary_heading_top` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_primary_heading_bottom` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_primary_description` text COLLATE utf8mb4_unicode_ci,
  `hero_primary_points` text COLLATE utf8mb4_unicode_ci,
  `hero_secondary_badge` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_secondary_heading_top` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_secondary_heading_bottom` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_secondary_description` text COLLATE utf8mb4_unicode_ci,
  `hero_secondary_points` text COLLATE utf8mb4_unicode_ci,
  `hero_info_eyebrow` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_info_title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_info_description` text COLLATE utf8mb4_unicode_ci,
  `hero_info_highlights` text COLLATE utf8mb4_unicode_ci,
  `hero_primary_right_label` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_primary_right_value` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_secondary_right_label` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hero_secondary_right_value` varchar(160) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `home_content` text COLLATE utf8mb4_unicode_ci,
  `about_content` text COLLATE utf8mb4_unicode_ci,
  `contact_content` text COLLATE utf8mb4_unicode_ci,
  `post_business_content` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `site_settings`
--

LOCK TABLES `site_settings` WRITE;
/*!40000 ALTER TABLE `site_settings` DISABLE KEYS */;
INSERT INTO `site_settings` VALUES (1,NULL,NULL,'2026-06-05 10:01:02','2026-06-10 09:54:08','India\'s Modern Business Directory',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'Trusted Across India','1M+ Listings','Search Smarter','500+ Cities',NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `site_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subcategories`
--

DROP TABLE IF EXISTS `subcategories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subcategories` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `category_id` int unsigned NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(140) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `status` enum('active','inactive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  UNIQUE KEY `subcategories_category_id_name` (`category_id`,`name`),
  KEY `subcategories_category_id` (`category_id`),
  CONSTRAINT `subcategories_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=127 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subcategories`
--

LOCK TABLES `subcategories` WRITE;
/*!40000 ALTER TABLE `subcategories` DISABLE KEYS */;
INSERT INTO `subcategories` VALUES (1,1,'General','restaurants-general',NULL,'General under Restaurants','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(2,2,'General','hotels-general',NULL,'General under Hotels','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(3,3,'General','hospitals-general',NULL,'General under Hospitals','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(4,4,'General','education-general',NULL,'General under Education','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(5,5,'General','electronics-general',NULL,'General under Electronics','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(6,6,'General','fashion-general',NULL,'General under Fashion','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(7,7,'General','automobiles-general',NULL,'General under Automobiles','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(8,8,'General','packers-and-movers-general',NULL,'General under Packers & Movers','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(9,9,'General','beauty-salon-general',NULL,'General under Beauty Salon','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(10,10,'General','home-services-general',NULL,'General under Home Services','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(11,11,'General','gym-and-fitness-general',NULL,'General under Gym & Fitness','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(12,12,'General','interior-designers-general',NULL,'General under Interior Designers','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(13,13,'General','event-management-general',NULL,'General under Event Management','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(14,14,'General','digital-marketing-general',NULL,'General under Digital Marketing','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(15,15,'General','travel-and-tourism-general',NULL,'General under Travel & Tourism','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(16,16,'General','vivah-services-general',NULL,'General under Vivah Services','active','2026-05-29 16:20:30','2026-05-29 16:20:30'),(17,17,'General','construction-services-general',NULL,'General under Construction Services','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(18,18,'General','supermarket-general',NULL,'General under Supermarket','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(19,19,'General','home-essentials-general',NULL,'General under Home Essentials','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(20,20,'General','snacks-and-beverages-general',NULL,'General under Snacks & Beverages','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(21,21,'General','personal-care-general',NULL,'General under Personal Care','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(22,3,'Doctors','hospitals-doctors',NULL,'Doctors under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(23,3,'Multi Speciality','hospitals-multi-speciality',NULL,'Multi Speciality under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(24,3,'Eye Care','hospitals-eye-care',NULL,'Eye Care under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(25,3,'Child Care','hospitals-child-care',NULL,'Child Care under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(26,3,'ENT','hospitals-ent',NULL,'ENT under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(27,3,'Gynecology','hospitals-gynecology',NULL,'Gynecology under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(28,3,'Cardiology','hospitals-cardiology',NULL,'Cardiology under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(29,3,'Diabetes','hospitals-diabetes',NULL,'Diabetes under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(30,3,'Orthopedic','hospitals-orthopedic',NULL,'Orthopedic under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(31,3,'Kidney Care','hospitals-kidney-care',NULL,'Kidney Care under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(32,3,'Gastro & Piles','hospitals-gastro-and-piles',NULL,'Gastro & Piles under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(33,3,'Dental','hospitals-dental',NULL,'Dental under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(34,3,'Ayurveda','hospitals-ayurveda',NULL,'Ayurveda under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(35,3,'Homeopathy','hospitals-homeopathy',NULL,'Homeopathy under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(36,3,'Oncology','hospitals-oncology',NULL,'Oncology under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(37,3,'Neurology','hospitals-neurology',NULL,'Neurology under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(38,3,'Skin Care','hospitals-skin-care',NULL,'Skin Care under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(39,3,'Psychiatry','hospitals-psychiatry',NULL,'Psychiatry under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(40,3,'Cancer Care','hospitals-cancer-care',NULL,'Cancer Care under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(41,3,'Physiotherapy','hospitals-physiotherapy',NULL,'Physiotherapy under Hospitals','active','2026-05-29 16:20:31','2026-05-29 16:20:31'),(42,1,'Fine Dining','restaurants-fine-dining',NULL,'Fine Dining under Restaurants','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(43,1,'Fast Food','restaurants-fast-food',NULL,'Fast Food under Restaurants','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(44,1,'Veg Restaurant','restaurants-veg-restaurant',NULL,'Veg Restaurant under Restaurants','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(45,1,'Non Veg Restaurant','restaurants-non-veg-restaurant',NULL,'Non Veg Restaurant under Restaurants','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(46,1,'Cafe','restaurants-cafe',NULL,'Cafe under Restaurants','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(47,2,'Luxury Hotels','hotels-luxury-hotels',NULL,'Luxury Hotels under Hotels','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(48,2,'Budget Hotels','hotels-budget-hotels',NULL,'Budget Hotels under Hotels','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(49,2,'Resorts','hotels-resorts',NULL,'Resorts under Hotels','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(50,2,'Business Hotels','hotels-business-hotels',NULL,'Business Hotels under Hotels','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(51,2,'Family Hotels','hotels-family-hotels',NULL,'Family Hotels under Hotels','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(52,3,'Doctor\'s','hospitals-doctors-1',NULL,'Doctor\'s under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(53,3,'नेत्र रोग','hospitals',NULL,'नेत्र रोग under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(54,3,'बाल रोग तज्ज्ञ','hospitals-1',NULL,'बाल रोग तज्ज्ञ under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(55,3,'कान, नाक, घसा','hospitals-2',NULL,'कान, नाक, घसा under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(56,3,'स्त्री रोग','hospitals-3',NULL,'स्त्री रोग under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(57,3,'हृदय विकार','hospitals-4',NULL,'हृदय विकार under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(58,3,'मधुमेह','hospitals-5',NULL,'मधुमेह under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(59,3,'हाडांचे उपचार','hospitals-6',NULL,'हाडांचे उपचार under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(60,3,'किडनी विकार','hospitals-7',NULL,'किडनी विकार under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(61,3,'पोटांचे विकार व मूळव्याध','hospitals-8',NULL,'पोटांचे विकार व मूळव्याध under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(62,3,'दंत रोग','hospitals-9',NULL,'दंत रोग under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(63,3,'आयुर्वेद','hospitals-10',NULL,'आयुर्वेद under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(64,3,'होमिओपॅथी','hospitals-11',NULL,'होमिओपॅथी under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(65,3,'कॅन्सरचे विकार','hospitals-12',NULL,'कॅन्सरचे विकार under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(66,3,'अर्धांगवायू','hospitals-13',NULL,'अर्धांगवायू under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(67,3,'त्वचा रोग','hospitals-14',NULL,'त्वचा रोग under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(68,3,'मानसिक रोग','hospitals-15',NULL,'मानसिक रोग under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(69,3,'कॅन्सर रोग','hospitals-16',NULL,'कॅन्सर रोग under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(70,3,'फिजिओथेरपी','hospitals-17',NULL,'फिजिओथेरपी under Hospitals','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(71,4,'Schools','education-schools',NULL,'Schools under Education','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(72,4,'Colleges','education-colleges',NULL,'Colleges under Education','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(73,4,'Coaching Classes','education-coaching-classes',NULL,'Coaching Classes under Education','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(74,4,'Training Institutes','education-training-institutes',NULL,'Training Institutes under Education','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(75,5,'Mobile Stores','electronics-mobile-stores',NULL,'Mobile Stores under Electronics','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(76,5,'Laptop Stores','electronics-laptop-stores',NULL,'Laptop Stores under Electronics','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(77,5,'Home Appliances','electronics-home-appliances',NULL,'Home Appliances under Electronics','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(78,5,'Repair Services','electronics-repair-services',NULL,'Repair Services under Electronics','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(79,6,'Mens Wear','fashion-mens-wear',NULL,'Mens Wear under Fashion','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(80,6,'Womens Wear','fashion-womens-wear',NULL,'Womens Wear under Fashion','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(81,6,'Kids Wear','fashion-kids-wear',NULL,'Kids Wear under Fashion','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(82,6,'Boutiques','fashion-boutiques',NULL,'Boutiques under Fashion','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(83,7,'Car Service','automobiles-car-service',NULL,'Car Service under Automobiles','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(84,7,'Bike Service','automobiles-bike-service',NULL,'Bike Service under Automobiles','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(85,7,'Spare Parts','automobiles-spare-parts',NULL,'Spare Parts under Automobiles','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(86,7,'Accessories','automobiles-accessories',NULL,'Accessories under Automobiles','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(87,8,'Home Shifting','packers-and-movers-home-shifting',NULL,'Home Shifting under Packers & Movers','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(88,8,'Office Relocation','packers-and-movers-office-relocation',NULL,'Office Relocation under Packers & Movers','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(89,8,'Local Moving','packers-and-movers-local-moving',NULL,'Local Moving under Packers & Movers','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(90,8,'Domestic Transport','packers-and-movers-domestic-transport',NULL,'Domestic Transport under Packers & Movers','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(91,9,'Hair Services','beauty-salon-hair-services',NULL,'Hair Services under Beauty Salon','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(92,9,'Skin Care','beauty-salon-skin-care',NULL,'Skin Care under Beauty Salon','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(93,9,'Bridal Makeup','beauty-salon-bridal-makeup',NULL,'Bridal Makeup under Beauty Salon','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(94,9,'Spa Services','beauty-salon-spa-services',NULL,'Spa Services under Beauty Salon','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(95,10,'Plumbing','home-services-plumbing',NULL,'Plumbing under Home Services','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(96,10,'Electrical','home-services-electrical',NULL,'Electrical under Home Services','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(97,10,'Cleaning','home-services-cleaning',NULL,'Cleaning under Home Services','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(98,10,'AC Repair','home-services-ac-repair',NULL,'AC Repair under Home Services','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(99,11,'Gyms','gym-and-fitness-gyms',NULL,'Gyms under Gym & Fitness','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(100,11,'Yoga Classes','gym-and-fitness-yoga-classes',NULL,'Yoga Classes under Gym & Fitness','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(101,11,'Personal Training','gym-and-fitness-personal-training',NULL,'Personal Training under Gym & Fitness','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(102,11,'CrossFit','gym-and-fitness-crossfit',NULL,'CrossFit under Gym & Fitness','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(103,12,'Home Interior','interior-designers-home-interior',NULL,'Home Interior under Interior Designers','active','2026-06-01 16:41:04','2026-06-01 16:41:04'),(105,12,'Modular Kitchen','interior-designers-modular-kitchen',NULL,'Modular Kitchen under Interior Designers','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(108,13,'Corporate Events','event-management-corporate-events',NULL,'Corporate Events under Event Management','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(110,13,'Decoration Services','event-management-decoration-services',NULL,'Decoration Services under Event Management','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(111,14,'SEO','digital-marketing-seo',NULL,'SEO under Digital Marketing','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(112,14,'Social Media Marketing','digital-marketing-social-media-marketing',NULL,'Social Media Marketing under Digital Marketing','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(114,14,'Content Marketing','digital-marketing-content-marketing',NULL,'Content Marketing under Digital Marketing','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(115,15,'Tour Packages','travel-and-tourism-tour-packages',NULL,'Tour Packages under Travel & Tourism','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(116,15,'Flight Booking','travel-and-tourism-flight-booking',NULL,'Flight Booking under Travel & Tourism','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(117,15,'Hotel Booking','travel-and-tourism-hotel-booking',NULL,'Hotel Booking under Travel & Tourism','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(118,15,'Visa Services','travel-and-tourism-visa-services',NULL,'Visa Services under Travel & Tourism','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(119,16,'Marriage Hall','vivah-services-marriage-hall',NULL,'Marriage Hall under Vivah Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(120,16,'Catering','vivah-services-catering',NULL,'Catering under Vivah Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(121,16,'Photography','vivah-services-photography',NULL,'Photography under Vivah Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(122,16,'Decoration','vivah-services-decoration',NULL,'Decoration under Vivah Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(123,17,'Contractors','construction-services-contractors',NULL,'Contractors under Construction Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(124,17,'Architects','construction-services-architects',NULL,'Architects under Construction Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05'),(126,17,'Material Suppliers','construction-services-material-suppliers',NULL,'Material Suppliers under Construction Services','active','2026-06-01 16:41:05','2026-06-01 16:41:05');
/*!40000 ALTER TABLE `subcategories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('admin','editor') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'admin',
  `status` enum('active','inactive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin','kaaypahije@gmail.com','$2a$10$VACceiCKtBKOFcIjMy0iN.kpEla61A8g/Y1YiuJhz/MqwIgoOX5Wa','admin','active','2026-05-29 15:59:42','2026-06-15 12:29:07');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'kaypahije'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-17 10:27:20
