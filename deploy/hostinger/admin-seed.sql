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
