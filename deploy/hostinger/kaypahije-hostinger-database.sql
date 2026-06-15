-- Kay Pahije Hostinger database import
-- Import this file in phpMyAdmin after selecting your Hostinger database.
-- Admin login after import:
-- Email: kaaypahije@gmail.com
-- Password: Kaypahije@123##

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'editor') NOT NULL DEFAULT 'admin',
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL UNIQUE,
  `slug` VARCHAR(140) NOT NULL UNIQUE,
  `image` VARCHAR(255) NULL,
  `description` TEXT NULL,
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `subcategories` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT UNSIGNED NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `slug` VARCHAR(140) NOT NULL UNIQUE,
  `image` VARCHAR(255) NULL,
  `description` TEXT NULL,
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_subcategories_category`
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`)
    ON UPDATE CASCADE ON DELETE CASCADE,
  UNIQUE KEY `uq_subcategory_category_name` (`category_id`, `name`),
  INDEX `idx_subcategory_category_id` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `businesses` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT UNSIGNED NOT NULL,
  `subcategory_id` INT UNSIGNED NOT NULL,
  `business_name` VARCHAR(180) NOT NULL,
  `slug` VARCHAR(200) NOT NULL UNIQUE,
  `price` DECIMAL(10, 2) NULL,
  `price_label` VARCHAR(120) NULL,
  `product_code` VARCHAR(80) NULL,
  `logo` VARCHAR(255) NULL,
  `banner` VARCHAR(255) NULL,
  `mobile` VARCHAR(20) NOT NULL,
  `whatsapp` VARCHAR(20) NULL,
  `email` VARCHAR(150) NULL,
  `website` VARCHAR(255) NULL,
  `address` TEXT NOT NULL,
  `area` VARCHAR(120) NULL,
  `city` VARCHAR(120) NOT NULL,
  `state` VARCHAR(120) NOT NULL,
  `pincode` VARCHAR(12) NULL,
  `map_link` TEXT NULL,
  `latitude` DECIMAL(11, 8) NULL,
  `longitude` DECIMAL(11, 8) NULL,
  `description` TEXT NULL,
  `services` TEXT NULL,
  `opening_time` VARCHAR(20) NULL,
  `closing_time` VARCHAR(20) NULL,
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `trending` TINYINT(1) NOT NULL DEFAULT 0,
  `verified` TINYINT(1) NOT NULL DEFAULT 0,
  `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  `seo_title` VARCHAR(255) NULL,
  `seo_description` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_business_category`
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT `fk_business_subcategory`
    FOREIGN KEY (`subcategory_id`) REFERENCES `subcategories`(`id`)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX `idx_business_category_id` (`category_id`),
  INDEX `idx_business_subcategory_id` (`subcategory_id`),
  INDEX `idx_business_status` (`status`),
  INDEX `idx_business_city` (`city`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `business_gallery` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT UNSIGNED NOT NULL,
  `image` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_gallery_business`
    FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`)
    ON UPDATE CASCADE ON DELETE CASCADE,
  INDEX `idx_business_gallery_business_id` (`business_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `hero_banner_primary` VARCHAR(255) NULL,
  `hero_banner_secondary` VARCHAR(255) NULL,
  `hero_primary_badge` VARCHAR(160) NULL,
  `hero_primary_heading_top` VARCHAR(255) NULL,
  `hero_primary_heading_bottom` VARCHAR(255) NULL,
  `hero_primary_description` TEXT NULL,
  `hero_primary_points` TEXT NULL,
  `hero_secondary_badge` VARCHAR(160) NULL,
  `hero_secondary_heading_top` VARCHAR(255) NULL,
  `hero_secondary_heading_bottom` VARCHAR(255) NULL,
  `hero_secondary_description` TEXT NULL,
  `hero_secondary_points` TEXT NULL,
  `hero_info_eyebrow` VARCHAR(160) NULL,
  `hero_info_title` VARCHAR(255) NULL,
  `hero_info_description` TEXT NULL,
  `hero_info_highlights` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO `users` (
  `name`,
  `email`,
  `password`,
  `role`,
  `status`,
  `created_at`,
  `updated_at`
) VALUES (
  'Admin',
  'kaaypahije@gmail.com',
  '$2a$10$4kY1I4fs7JDSNNbGM1VuEOu1FRRbESoLGKhEdW/d.A9PtHZbpfRAS',
  'admin',
  'active',
  NOW(),
  NOW()
)
ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `password` = VALUES(`password`),
  `role` = VALUES(`role`),
  `status` = VALUES(`status`),
  `updated_at` = CURRENT_TIMESTAMP;
