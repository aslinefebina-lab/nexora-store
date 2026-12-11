-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 06, 2026 at 05:04 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `shop_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'Living Room'),
(2, 'Furniture'),
(3, 'Lighting'),
(4, 'Decor'),
(5, 'Workspace'),
(6, 'Kitchen'),
(7, 'Textiles');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `status` enum('Pending','Shipped','Delivered','Cancelled') DEFAULT 'Pending',
  `name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `address` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `qty` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) DEFAULT NULL,
  `name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock` int(11) DEFAULT 0,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `category_id`, `name`, `description`, `price`, `stock`, `image`, `created_at`) VALUES
(1, 2, 'Forma Lounge Chair', 'A sculptural lounge chair designed for comfort and contemporary interiors.', 12999.00, 15, 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900', '2026-12-06 03:29:27'),
(2, 2, 'Nordic Side Table', 'A minimal side table with a warm natural finish.', 5499.00, 20, 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900', '2026-12-06 03:29:27'),
(3, 2, 'Sculpted Accent Chair', 'A refined accent chair that brings character to any living space.', 8999.00, 12, 'https://images.unsplash.com/photo-1598300053653-3c6f4b9f7a4b?w=900', '2026-12-06 03:29:27'),
(4, 3, 'Halo Pendant Light', 'A contemporary pendant light for warm, atmospheric interiors.', 4299.00, 18, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900', '2026-12-06 03:29:27'),
(5, 3, 'Arc Table Lamp', 'A modern table lamp with a soft ambient glow.', 3199.00, 25, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900', '2026-12-06 03:29:27'),
(6, 4, 'Abstract Ceramic Vase', 'A handcrafted-inspired decorative vase for considered spaces.', 1899.00, 30, 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900', '2026-12-06 03:29:27'),
(7, 4, 'Minimalist Wall Art', 'A neutral-toned art piece that adds a subtle focal point.', 2499.00, 14, 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', '2026-12-06 03:29:27'),
(8, 6, 'Stoneware Dinner Set', 'A timeless stoneware set for everyday dining.', 3599.00, 16, 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900', '2026-12-06 03:29:27'),
(9, 6, 'Artisan Serving Bowl', 'A versatile serving bowl with a clean, understated design.', 1499.00, 22, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900', '2026-12-06 03:29:27'),
(10, 7, 'Linen Cushion Cover', 'A soft-textured cushion cover in a versatile neutral shade.', 899.00, 40, 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=900', '2026-12-06 03:29:27'),
(11, 7, 'Woven Throw Blanket', 'A comfortable woven throw for relaxed living spaces.', 2199.00, 20, 'https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=900', '2026-12-06 03:29:27'),
(12, 5, 'Studio Desk Organizer', 'A practical organizer to keep your workspace clean and composed.', 1299.00, 35, 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900', '2026-12-06 03:29:27'),
(13, 2, 'Forma Lounge Chair', 'A sculptural lounge chair designed for comfort and contemporary interiors.', 12999.00, 15, 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900', '2026-12-06 03:29:48'),
(14, 2, 'Nordic Side Table', 'A minimal side table with a warm natural finish.', 5499.00, 20, 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900', '2026-12-06 03:29:48'),
(15, 2, 'Sculpted Accent Chair', 'A refined accent chair that brings character to any living space.', 8999.00, 12, 'https://images.unsplash.com/photo-1598300053653-3c6f4b9f7a4b?w=900', '2026-12-06 03:29:48'),
(16, 3, 'Halo Pendant Light', 'A contemporary pendant light for warm, atmospheric interiors.', 4299.00, 18, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900', '2026-12-06 03:29:48'),
(17, 3, 'Arc Table Lamp', 'A modern table lamp with a soft ambient glow.', 3199.00, 25, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900', '2026-12-06 03:29:48'),
(18, 4, 'Abstract Ceramic Vase', 'A handcrafted-inspired decorative vase for considered spaces.', 1899.00, 30, 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900', '2026-12-06 03:29:48'),
(19, 4, 'Minimalist Wall Art', 'A neutral-toned art piece that adds a subtle focal point.', 2499.00, 14, 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900', '2026-12-06 03:29:48'),
(20, 6, 'Stoneware Dinner Set', 'A timeless stoneware set for everyday dining.', 3599.00, 16, 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900', '2026-12-06 03:29:48'),
(21, 6, 'Artisan Serving Bowl', 'A versatile serving bowl with a clean, understated design.', 1499.00, 22, 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900', '2026-12-06 03:29:48'),
(22, 7, 'Linen Cushion Cover', 'A soft-textured cushion cover in a versatile neutral shade.', 899.00, 40, 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=900', '2026-12-06 03:29:48'),
(23, 7, 'Woven Throw Blanket', 'A comfortable woven throw for relaxed living spaces.', 2199.00, 20, 'https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=900', '2026-12-06 03:29:48'),
(24, 5, 'Studio Desk Organizer', 'A practical organizer to keep your workspace clean and composed.', 1299.00, 35, 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900', '2026-12-06 03:29:48');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `token` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `token`, `created_at`) VALUES
(1, 'ATELIER Admin', 'admin@atelier09.com', '$2y$10$SUx4jY8AXByo6o0JlZvDderJ87RP5sx.uf1QlZQh2fTVLOyjA2NGK', 'admin', NULL, '2026-12-05 14:46:32'),
(2, 'Asline', 'aslinefebina@gmail.com', '$2y$10$a42.wbYBmEYWJuRUegP5TeMIaxr2HraBOyA7SErWed85jRQG.Gaf.', 'user', '08811ba0ab69b25e4b9e0d41ec031f0a0b6ba9e2db0646e3dcf94d720abda564', '2026-12-05 15:52:27');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
