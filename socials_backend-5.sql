-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jun 08, 2025 at 05:51 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `socials_backend`
--
CREATE DATABASE IF NOT EXISTS `socials_backend` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `socials_backend`;

-- --------------------------------------------------------

--
-- Table structure for table `Bookmarks`
--

DROP TABLE IF EXISTS `Bookmarks`;
CREATE TABLE IF NOT EXISTS `Bookmarks` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `post_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `post_id` (`post_id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- RELATIONSHIPS FOR TABLE `Bookmarks`:
--   `post_id`
--       `Posts` -> `id`
--   `user_id`
--       `Users` -> `id`
--

--
-- Dumping data for table `Bookmarks`
--

INSERT INTO `Bookmarks` (`id`, `post_id`, `user_id`, `createdAt`, `updatedAt`) VALUES
(3, 34, 7, '2025-05-16 21:06:48', '2025-05-16 21:06:48'),
(5, 33, 7, '2025-05-16 21:07:03', '2025-05-16 21:07:03'),
(6, 32, 7, '2025-05-16 21:07:07', '2025-05-16 21:07:07'),
(7, 31, 7, '2025-05-16 21:07:09', '2025-05-16 21:07:09'),
(8, 30, 7, '2025-05-16 21:07:12', '2025-05-16 21:07:12'),
(13, 34, 1, '2025-05-20 20:59:23', '2025-05-20 20:59:23');

-- --------------------------------------------------------

--
-- Table structure for table `Comments`
--

DROP TABLE IF EXISTS `Comments`;
CREATE TABLE IF NOT EXISTS `Comments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `post_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`content`)),
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `parentCommentId` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `post_id` (`post_id`),
  KEY `user_id` (`user_id`),
  KEY `Comments_parentCommentId_foreign_idx` (`parentCommentId`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- RELATIONSHIPS FOR TABLE `Comments`:
--   `parentCommentId`
--       `Comments` -> `id`
--   `post_id`
--       `Posts` -> `id`
--   `user_id`
--       `Users` -> `id`
--

--
-- Dumping data for table `Comments`
--

INSERT INTO `Comments` (`id`, `post_id`, `user_id`, `content`, `createdAt`, `updatedAt`, `parentCommentId`) VALUES
(1, 24, 1, '{\"text\":\"comment 1\",\"media\":null,\"gif\":null}', '2025-05-12 10:34:34', '2025-05-12 10:34:34', NULL),
(2, 24, 1, '{\"text\":\"comment 2\",\"media\":null,\"gif\":null}', '2025-05-12 10:34:39', '2025-05-12 10:34:39', NULL),
(3, 24, 1, '{\"text\":\"comment 3\",\"media\":null,\"gif\":null}', '2025-05-12 10:34:44', '2025-05-12 10:34:44', NULL),
(4, 24, 1, '{\"text\":\"comment 4\\r\\n\",\"media\":null,\"gif\":null}', '2025-05-12 10:34:49', '2025-05-12 10:34:49', NULL),
(5, 24, 1, '{\"text\":\"comment 1 reply 1\",\"media\":null,\"gif\":null}', '2025-05-12 10:35:17', '2025-05-12 10:35:17', 1),
(6, 24, 1, '{\"text\":\"comment 1 reply 2 changed gif edit comment only\",\"gif\":{\"type\":\"gif\",\"url\":\"https://media2.giphy.com/media/noyBeNjH4nbtXV5ZLA/giphy.gif?cid=d1da565car5lskdahfvwa8jbfq6kvxkamjnb72rr9itxh0gb&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-05-12 10:35:57', '2025-05-16 14:48:31', 5),
(7, 24, 1, '{\"text\":\"comment 5\",\"media\":null,\"gif\":null}', '2025-05-12 15:26:53', '2025-05-12 15:26:53', NULL),
(8, 24, 1, '{\"text\":\"comment 5 reply 1 edit 1\"}', '2025-05-12 15:27:14', '2025-05-16 14:35:50', 7),
(10, 24, 1, '{\"text\":\"comment 7\",\"media\":null,\"gif\":null}', '2025-05-12 15:34:24', '2025-05-12 15:34:24', NULL),
(11, 24, 1, '{\"text\":\"comment 8 edited 1\"}', '2025-05-12 15:36:23', '2025-05-15 13:05:22', NULL),
(12, 24, 1, '{\"text\":\"comment 5 reply reply 1\",\"media\":null,\"gif\":null}', '2025-05-14 11:07:06', '2025-05-14 11:07:06', 8),
(13, 33, 1, '{\"text\":\"comment 1\",\"media\":null,\"gif\":null}', '2025-05-14 11:07:30', '2025-05-14 11:07:30', NULL),
(14, 33, 1, '{\"text\":\"repply 1\",\"media\":null,\"gif\":null}', '2025-05-14 11:07:39', '2025-05-14 11:07:39', 13),
(15, 33, 1, '{\"text\":\"\",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media0.giphy.com/media/HzPtbOKyBoBFsK4hyc/giphy.gif?cid=d1da565cc3wbsdj8som4rlo1b60bqrqlmw2ksd3n8yqtx4ib&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-05-14 11:08:09', '2025-05-14 11:08:09', 14),
(16, 24, 1, '{\"text\":\"comment 9 edit 1\"}', '2025-05-15 13:20:56', '2025-05-15 13:21:12', NULL),
(17, 24, 1, '{\"text\":\"comment 10 edit 1\"}', '2025-05-15 13:24:20', '2025-05-15 13:24:40', NULL),
(19, 24, 1, '{\"text\":\"comment 11 edit 1\"}', '2025-05-16 14:35:18', '2025-05-16 14:35:38', NULL),
(20, 24, 1, '{\"text\":\"comment 1 reply 2.1 add image updated image try 2, try 3\",\"media\":{\"type\":\"image\",\"url\":\"/assets/comments/1747407422978-pic1.jpg\"}}', '2025-05-16 14:36:53', '2025-05-16 14:57:10', 6),
(23, 34, 7, '{\"text\":\"ky eshte komenti im i pare\",\"media\":null}', '2025-05-16 21:05:21', '2025-05-16 21:05:41', NULL),
(24, 34, 7, '{\"text\":\"ky eshte nje reply komenti\",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media0.giphy.com/media/3ogwFGEHrVxusDbDjO/giphy.gif?cid=d1da565cwsux6qne9p8i49z731m9wpwfe0p2jg0jimk0xtfi&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-05-16 21:06:23', '2025-05-16 21:06:23', 23);

-- --------------------------------------------------------

--
-- Table structure for table `Follows`
--

DROP TABLE IF EXISTS `Follows`;
CREATE TABLE IF NOT EXISTS `Follows` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `followerId` int(11) NOT NULL,
  `followingId` int(11) NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT current_timestamp(),
  `updatedAt` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_follower_following` (`followerId`,`followingId`),
  KEY `idx_follows_followerId` (`followerId`),
  KEY `idx_follows_followingId` (`followingId`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- RELATIONSHIPS FOR TABLE `Follows`:
--   `followerId`
--       `Users` -> `id`
--   `followingId`
--       `Users` -> `id`
--

--
-- Dumping data for table `Follows`
--

INSERT INTO `Follows` (`id`, `followerId`, `followingId`, `createdAt`, `updatedAt`) VALUES
(32, 2, 1, '2025-04-22 09:28:48', '2025-04-22 09:28:48'),
(36, 1, 4, '2025-04-22 16:44:52', '2025-04-22 16:44:52'),
(41, 1, 7, '2025-05-20 20:58:05', '2025-05-20 20:58:05');

-- --------------------------------------------------------

--
-- Table structure for table `Likes`
--

DROP TABLE IF EXISTS `Likes`;
CREATE TABLE IF NOT EXISTS `Likes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `post_id` int(11) DEFAULT NULL,
  `user_id` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `comment_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `Likes_comment_id_foreign_idx` (`comment_id`),
  KEY `post_id` (`post_id`)
) ;

--
-- RELATIONSHIPS FOR TABLE `Likes`:
--   `comment_id`
--       `Comments` -> `id`
--   `post_id`
--       `Posts` -> `id`
--   `user_id`
--       `Users` -> `id`
--   `post_id`
--       `Posts` -> `id`
--   `user_id`
--       `Users` -> `id`
--   `post_id`
--       `Posts` -> `id`
--   `user_id`
--       `Users` -> `id`
--   `post_id`
--       `Posts` -> `id`
--

--
-- Dumping data for table `Likes`
--

INSERT INTO `Likes` (`id`, `post_id`, `user_id`, `createdAt`, `updatedAt`, `comment_id`) VALUES
(1, NULL, 1, '2025-05-15 13:24:47', '2025-05-15 13:24:47', 17),
(2, NULL, 1, '2025-05-15 13:24:48', '2025-05-15 13:24:48', 16),
(3, NULL, 1, '2025-05-15 13:24:49', '2025-05-15 13:24:49', 11),
(4, NULL, 1, '2025-05-15 13:24:50', '2025-05-15 13:24:50', 10),
(6, NULL, 1, '2025-05-16 14:57:15', '2025-05-16 14:57:15', 20),
(7, NULL, 2, '2025-05-16 15:46:16', '2025-05-16 15:46:16', 7),
(8, NULL, 2, '2025-05-16 15:46:17', '2025-05-16 15:46:17', 8),
(10, NULL, 7, '2025-05-16 21:05:51', '2025-05-16 21:05:51', 23),
(12, 34, 7, '2025-05-16 21:05:53', '2025-05-16 21:05:53', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `Posts`
--

DROP TABLE IF EXISTS `Posts`;
CREATE TABLE IF NOT EXISTS `Posts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `content` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`content`)),
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- RELATIONSHIPS FOR TABLE `Posts`:
--   `user_id`
--       `Users` -> `id`
--

--
-- Dumping data for table `Posts`
--

INSERT INTO `Posts` (`id`, `user_id`, `content`, `createdAt`, `updatedAt`) VALUES
(1, 2, '\"{\\\"text\\\":\\\"test2\\\",\\\"media\\\":{\\\"type\\\":\\\"image\\\",\\\"url\\\":\\\"/assets/posts/1744638567409-pic1.jpg\\\"},\\\"gif\\\":null}\"', '2025-04-14 13:49:27', '2025-04-14 13:49:27'),
(2, 2, '\"{\\\"text\\\":\\\"test2\\\",\\\"media\\\":null,\\\"gif\\\":null}\"', '2025-04-14 14:14:44', '2025-04-14 14:14:44'),
(3, 1, '{\"text\":\"Me rn\",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://giphy.com/gifs/scaler-official-monday-computer-laptop-scZPhLqaVOM1qG4lT9\"}}', '2025-04-14 21:33:58', '2025-04-14 21:33:58'),
(4, 1, '{\"text\":\"test1\",\"media\":null,\"gif\":null}', '2025-04-14 21:34:20', '2025-04-14 21:34:20'),
(5, 1, '{\"text\":\"\",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media1.giphy.com/media/scZPhLqaVOM1qG4lT9/giphy.gif?cid=d1da565cqn8c79rozerjzfgguzqrevj775ghi7ob4rwklhtj&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-04-14 23:14:05', '2025-04-14 23:14:05'),
(6, 3, '{\"text\":\"test 3 \",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media1.giphy.com/media/cYZkY9HeKgofpQnOUl/giphy.gif?cid=d1da565cn5w47ynhl76br9aqx6n9q6vrwg8vwolfhms8lo8c&ep=v1_gifs_trending&rid=giphy.gif&ct=g\"}}', '2025-04-15 15:08:42', '2025-04-15 15:08:42'),
(7, 3, '{\"text\":\"test 3.2\",\"media\":{\"type\":\"image\",\"url\":\"/assets/posts/1744730127350-pic1.jpg\"},\"gif\":null}', '2025-04-15 15:15:27', '2025-04-15 15:15:27'),
(8, 3, '{\"text\":\"test 3.2\",\"media\":null,\"gif\":null}', '2025-04-15 15:18:19', '2025-04-15 15:18:19'),
(9, 3, '{\"text\":\"test 3.3\",\"media\":null,\"gif\":null}', '2025-04-15 15:29:37', '2025-04-15 15:29:37'),
(10, 3, '{\"text\":\"test 3.3\",\"media\":null,\"gif\":null}', '2025-04-15 15:30:03', '2025-04-15 15:30:03'),
(11, 3, '{\"text\":\"test 3.3\",\"media\":null,\"gif\":null}', '2025-04-15 15:30:36', '2025-04-15 15:30:36'),
(12, 3, '{\"text\":\"test3\",\"media\":null,\"gif\":null}', '2025-04-15 15:32:02', '2025-04-15 15:32:02'),
(13, 3, '{\"text\":\"test 3\",\"media\":null,\"gif\":null}', '2025-04-15 15:32:52', '2025-04-15 15:32:52'),
(14, 3, '{\"text\":\"test 3.6\",\"media\":null,\"gif\":null}', '2025-04-15 15:33:21', '2025-04-15 15:33:21'),
(15, 3, '{\"text\":\"test 3.7\",\"media\":null,\"gif\":null}', '2025-04-15 15:33:40', '2025-04-15 15:33:40'),
(16, 3, '{\"text\":\"test test\",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media2.giphy.com/media/MVna9PlqSD4GEoLXGm/giphy.gif?cid=d1da565cjt974alur1gvqszmql8n0dha2lvge6e53081o9rh&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-04-15 16:25:43', '2025-04-15 16:25:43'),
(17, 1, '{\"text\":\"hi\",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media1.giphy.com/media/fPRwBcYd71Lox1v7p2/giphy.gif?cid=d1da565cs1ef5ixhs1lkibyna28nbi0dwo8seqq5r4pr0zri&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-04-18 10:52:24', '2025-04-18 10:52:24'),
(23, 2, '{\"text\":\"new post\",\"media\":null,\"gif\":null}', '2025-04-23 15:41:42', '2025-04-23 15:41:42'),
(24, 2, '{\"text\":\"new post\",\"media\":null,\"gif\":null}', '2025-04-23 15:41:49', '2025-04-23 15:41:49'),
(25, 1, '{\"text\":\"new post test\",\"media\":null,\"gif\":null}', '2025-04-28 14:33:12', '2025-04-28 14:33:12'),
(26, 1, '{\"text\":\"new post test\",\"media\":null,\"gif\":null}', '2025-04-28 14:45:12', '2025-04-28 14:45:12'),
(27, 1, '{\"text\":\"new post \",\"media\":null,\"gif\":{\"type\":\"gif\",\"url\":\"https://media0.giphy.com/media/cCbJ4Q6wjrNR812LgO/giphy.gif?cid=d1da565ckmwgzp0ubxvt3oabarxzdwiuqm5y1ulwo0l99cwp&ep=v1_gifs_search&rid=giphy.gif&ct=g\"}}', '2025-04-30 09:52:29', '2025-04-30 09:52:29'),
(28, 1, '{\"text\":\"another post\",\"media\":null,\"gif\":null}', '2025-04-30 10:09:57', '2025-04-30 10:09:57'),
(29, 1, '{\"text\":\"ANOTHER POST\",\"media\":null,\"gif\":null}', '2025-04-30 10:12:24', '2025-04-30 10:12:24'),
(30, 1, '{\"text\":\"post 1\",\"media\":null,\"gif\":null}', '2025-04-30 10:12:51', '2025-04-30 10:12:51'),
(31, 1, '{\"text\":\"post 2\",\"media\":null,\"gif\":null}', '2025-04-30 10:13:03', '2025-04-30 10:13:03'),
(32, 1, '{\"text\":\"post check\",\"media\":null,\"gif\":null}', '2025-04-30 10:16:11', '2025-04-30 10:16:11'),
(33, 1, '{\"text\":\"new post\\r\\n\",\"media\":null,\"gif\":null}', '2025-05-12 10:19:37', '2025-05-12 10:19:37'),
(34, 7, '{\"text\":\"ky eshte posti im i pare\",\"media\":{\"type\":\"image\",\"url\":\"/assets/posts/1747429495455-pic1.jpg\"},\"gif\":null}', '2025-05-16 21:04:55', '2025-05-16 21:04:55');

-- --------------------------------------------------------

--
-- Table structure for table `SequelizeMeta`
--

DROP TABLE IF EXISTS `SequelizeMeta`;
CREATE TABLE IF NOT EXISTS `SequelizeMeta` (
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`name`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

--
-- RELATIONSHIPS FOR TABLE `SequelizeMeta`:
--

--
-- Dumping data for table `SequelizeMeta`
--

INSERT INTO `SequelizeMeta` (`name`) VALUES
('20250414124214-create-users.js'),
('20250414124216-create-posts.js'),
('20250414124217-create-comments.js'),
('20250414124219-create-likes.js'),
('20250417153020-create-followers.js'),
('20250426145809-add-parentId-comments.js'),
('20250426151458-add-parentId-comments.js'),
('20250426153831-updated-likes-table.js'),
('20250428100308-add-commentId-to-like-table.js'),
('20250503154212-create-bookmark.js');

-- --------------------------------------------------------

--
-- Table structure for table `Users`
--

DROP TABLE IF EXISTS `Users`;
CREATE TABLE IF NOT EXISTS `Users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `dob` date DEFAULT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `profilePicture` varchar(255) DEFAULT 'assets/profile/default-profile-picture.jpg',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- RELATIONSHIPS FOR TABLE `Users`:
--

--
-- Dumping data for table `Users`
--

INSERT INTO `Users` (`id`, `name`, `last_name`, `dob`, `username`, `email`, `password`, `profilePicture`, `createdAt`, `updatedAt`) VALUES
(1, 'test1', NULL, '2005-06-14', 'test1', 'test1@email.com', '$2b$10$47Q4iPNvC7VyY8IRhDeSteRcXa4RAqMbMsDmGy4uK8wSfPf98xmSW', 'assets/profile/default-profile-picture.jpg', '2025-04-14 13:32:09', '2025-04-14 13:32:09'),
(2, 'test2', NULL, '1994-02-12', 'test2', 'test2@email.com', '$2b$10$n270ojGGH/WQct7CBLTg3eELRVqF4/tCxbjseQ6vOJ9uzm4hPGQ1W', 'assets/profile/default-profile-picture.jpg', '2025-04-14 13:39:27', '2025-04-14 13:39:27'),
(3, 'test3', NULL, '1978-06-09', 'test3', 'test3@email.com', '$2b$10$LNZlkr2X/NN.KsdXFqVpvOC3CL9NKHPCFL7rJFqFf9dyJ2lImclUG', 'assets/profile/default-profile-picture.jpg', '2025-04-15 12:54:47', '2025-04-15 12:54:47'),
(4, 'test4', NULL, '1999-05-20', 'test4', 'test4@emial.com', '$2b$10$ouSeBaRXwywhE./kppAE9O3xS9W8Bto4/xLlejw89/twjDh9oWrGO', 'assets/profile/default-profile-picture.jpg', '2025-04-15 15:43:15', '2025-04-15 15:43:15'),
(6, 'test6', NULL, '1999-07-03', 'test6', 'test6@email.com', '$2b$10$zB3EUJ2bCoE7uhVpiDxxbuAurcqusj6FK/r.HnvbbdQy/qj48E7jK', 'assets/profile/default-profile-picture.jpg', '2025-04-29 16:58:04', '2025-04-29 16:58:04'),
(7, 'test7', NULL, '1999-10-13', 'test7', 'test7@email.com', '$2b$10$P/YgH2RquAKljfmmoZbcRuzO9CJAXmXIPicbEaoWdAfF0t/yBipTa', 'assets/profile/default-profile-picture.jpg', '2025-05-16 21:04:03', '2025-05-16 21:04:03'),
(8, 'test8', NULL, '1999-02-12', 'test8', 'test8@email.com', '$2b$10$KK8pcKw0Rop1GauioVjPROhESbW9tNFRIHVU5R58FagqvDShztNKy', 'assets/profile/default-profile-picture.jpg', '2025-05-17 16:15:25', '2025-05-17 16:15:25'),
(9, 'test9', 'test9', '1999-03-25', 'test9', 'test9@email.com', '$2b$10$3MNTIYD7KCHLMQ19RNLAouhYCM8dhokJ0EIMhdl4yzJRxgQ7g1j7S', 'assets/profile/default-profile-picture.jpg', '2025-05-17 17:29:44', '2025-05-17 17:29:44');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `Bookmarks`
--
ALTER TABLE `Bookmarks`
  ADD CONSTRAINT `bookmarks_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `bookmarks_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `Comments`
--
ALTER TABLE `Comments`
  ADD CONSTRAINT `Comments_parentCommentId_foreign_idx` FOREIGN KEY (`parentCommentId`) REFERENCES `Comments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `Follows`
--
ALTER TABLE `Follows`
  ADD CONSTRAINT `follows_ibfk_1` FOREIGN KEY (`followerId`) REFERENCES `Users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `follows_ibfk_2` FOREIGN KEY (`followingId`) REFERENCES `Users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `Likes`
--
ALTER TABLE `Likes`
  ADD CONSTRAINT `Likes_comment_id_foreign_idx` FOREIGN KEY (`comment_id`) REFERENCES `Comments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `likes_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE,
  ADD CONSTRAINT `likes_ibfk_3` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_4` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_5` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_6` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_7` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `Posts`
--
ALTER TABLE `Posts`
  ADD CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
SET FOREIGN_KEY_CHECKS=1;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
