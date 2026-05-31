-- =============================================
-- Growth Platform - 数据库初始化脚本
-- =============================================

CREATE DATABASE IF NOT EXISTS growth_platform
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE growth_platform;

-- =============================================
-- 1. 用户表
-- =============================================
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
    `id`          BIGINT       NOT NULL AUTO_INCREMENT COMMENT '用户ID',
    `username`    VARCHAR(50)  NOT NULL COMMENT '用户名',
    `email`       VARCHAR(100) NOT NULL COMMENT '邮箱',
    `password`    VARCHAR(255) NOT NULL COMMENT '加密密码',
    `nickname`    VARCHAR(50)  DEFAULT NULL COMMENT '昵称',
    `avatar`      VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
    `birthday`    DATE         DEFAULT NULL COMMENT '出生日期（时间线起点）',
    `role`        VARCHAR(20)  DEFAULT 'USER' COMMENT '角色：ADMIN/USER',
    `status`      TINYINT      DEFAULT 1 COMMENT '状态：0禁用 1启用',
    `create_time` DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    `deleted`     TINYINT      DEFAULT 0 COMMENT '逻辑删除：0未删除 1已删除',
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_email` (`email`),
    UNIQUE KEY `uk_username` (`username`),
    KEY `idx_status` (`status`, `deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- =============================================
-- 2. 日记表
-- =============================================
DROP TABLE IF EXISTS `diary`;
CREATE TABLE `diary` (
    `id`          BIGINT       NOT NULL AUTO_INCREMENT COMMENT '日记ID',
    `user_id`     BIGINT       NOT NULL COMMENT '所属用户',
    `title`       VARCHAR(200) DEFAULT NULL COMMENT '日记标题',
    `content`     LONGTEXT     DEFAULT NULL COMMENT '日记内容（Markdown）',
    `diary_date`  DATE         NOT NULL COMMENT '日记日期',
    `mood`        VARCHAR(20)  DEFAULT NULL COMMENT '心情：happy/calm/sad/excited/anxious',
    `tags`        VARCHAR(500) DEFAULT NULL COMMENT '标签（JSON数组字符串）',
    `create_time` DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    `deleted`     TINYINT      DEFAULT 0 COMMENT '逻辑删除',
    PRIMARY KEY (`id`),
    KEY `idx_user_date` (`user_id`, `diary_date`),
    KEY `idx_user_deleted` (`user_id`, `deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='日记表';

-- =============================================
-- 3. 博客表
-- =============================================
DROP TABLE IF EXISTS `blog`;
CREATE TABLE `blog` (
    `id`          BIGINT       NOT NULL AUTO_INCREMENT COMMENT '博客ID',
    `user_id`     BIGINT       NOT NULL COMMENT '所属用户',
    `title`       VARCHAR(200) NOT NULL COMMENT '博客标题',
    `slug`        VARCHAR(200) NOT NULL COMMENT 'URL标识（唯一）',
    `content`     LONGTEXT     DEFAULT NULL COMMENT 'Markdown内容',
    `summary`     VARCHAR(500) DEFAULT NULL COMMENT '摘要',
    `cover_image` VARCHAR(500) DEFAULT NULL COMMENT '封面图URL',
    `is_public`   TINYINT      DEFAULT 0 COMMENT '0私有 1公开',
    `view_count`  INT          DEFAULT 0 COMMENT '浏览次数',
    `tags`        VARCHAR(500) DEFAULT NULL COMMENT '标签（JSON数组字符串）',
    `create_time` DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    `deleted`     TINYINT      DEFAULT 0 COMMENT '逻辑删除',
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_slug` (`slug`),
    KEY `idx_user_public` (`user_id`, `is_public`, `deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='博客表';

-- =============================================
-- 4. 成长时间线事件表
-- =============================================
DROP TABLE IF EXISTS `timeline_event`;
CREATE TABLE `timeline_event` (
    `id`          BIGINT       NOT NULL AUTO_INCREMENT COMMENT '事件ID',
    `user_id`     BIGINT       NOT NULL COMMENT '所属用户',
    `event_date`  DATE         NOT NULL COMMENT '事件发生日期',
    `title`       VARCHAR(200) NOT NULL COMMENT '事件标题',
    `description` TEXT         DEFAULT NULL COMMENT '详细描述',
    `event_type`  VARCHAR(20)  DEFAULT NULL COMMENT '类型：learning/work/life/achievement/challenge',
    `images`      VARCHAR(2000) DEFAULT NULL COMMENT '图片URL数组（JSON数组字符串）',
    `importance`  TINYINT      DEFAULT 3 COMMENT '重要性 1-5星',
    `create_time` DATETIME     DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `update_time` DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    `deleted`     TINYINT      DEFAULT 0 COMMENT '逻辑删除',
    PRIMARY KEY (`id`),
    KEY `idx_user_date` (`user_id`, `event_date`),
    KEY `idx_user_deleted` (`user_id`, `deleted`),
    KEY `idx_type` (`event_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='时间线事件表';

-- =============================================
-- 5. AI 对话历史表
-- =============================================
DROP TABLE IF EXISTS `ai_conversation`;
CREATE TABLE `ai_conversation` (
    `id`             BIGINT   NOT NULL AUTO_INCREMENT COMMENT '对话ID',
    `user_id`        BIGINT   NOT NULL COMMENT '所属用户',
    `question`       TEXT     NOT NULL COMMENT '用户问题',
    `answer`         TEXT     NOT NULL COMMENT 'AI回答',
    `context_config` VARCHAR(500) DEFAULT NULL COMMENT '上下文配置（JSON字符串）',
    `create_time`    DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `deleted`        TINYINT  DEFAULT 0 COMMENT '逻辑删除',
    PRIMARY KEY (`id`),
    KEY `idx_user_time` (`user_id`, `create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='AI对话历史表';


-- =============================================
-- 示例数据
-- =============================================

-- 密码全是 abc123456（BCrypt 加密）
INSERT INTO `user` (`id`, `username`, `email`, `password`, `nickname`, `birthday`, `role`, `status`) VALUES
(1, 'alice',   'alice@example.com',   '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '爱丽丝', '1995-03-15', 'USER', 1),
(2, 'bob',     'bob@example.com',     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '鲍勃',   '1998-07-22', 'USER', 1),
(3, 'admin',   'admin@growth.com',    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '管理员', '1990-01-01', 'ADMIN', 1);

INSERT INTO `diary` (`user_id`, `title`, `content`, `diary_date`, `mood`, `tags`) VALUES
(1, '开始学习 Spring Boot', '今天开始学习 Spring Boot 框架，感觉很有趣。\n\n认识了 IoC 和 AOP 的概念，写了一个 Hello World 接口。', '2026-01-05', 'happy', '["学习","Java"]'),
(1, '项目进展顺利', 'Growth Platform 的后端基本框架搭好了，\n用了 MyBatis-Plus 操作数据库真的很方便。', '2026-01-20', 'excited', '["开发","项目"]'),
(1, '今天有点累', '加班到很晚，但是看到功能跑通还是很开心的。\n明天继续加油！', '2026-02-10', 'calm', '["工作"]'),
(2, '第一次写日记', '注册了这个平台，打算每天记录一点东西。', '2026-01-08', 'happy', '["日常"]'),
(2, '读了一本好书', '《代码整洁之道》真的值得每个程序员读一遍。', '2026-02-01', 'calm', '["阅读","编程"]');

INSERT INTO `blog` (`user_id`, `title`, `slug`, `content`, `summary`, `is_public`, `view_count`, `tags`) VALUES
(1, 'Spring Boot 入门指南', 'spring-boot-guide',
 '# Spring Boot 入门指南\n\n## 什么是 Spring Boot\n\nSpring Boot 是 Spring 框架的一个子项目，旨在简化 Spring 应用的初始搭建和开发过程。\n\n## 快速开始\n\n```java\n@SpringBootApplication\npublic class Application {\n    public static void main(String[] args) {\n        SpringApplication.run(Application.class, args);\n    }\n}\n```\n\n就是这么简单！',
 'Spring Boot 入门指南，从零开始搭建你的第一个 Spring Boot 应用。', 1, 128, '["Spring Boot","Java","教程"]'),

(1, 'MyBatis-Plus 使用心得', 'mybatis-plus-tips',
 '# MyBatis-Plus 使用心得\n\n## 为什么选择 MyBatis-Plus\n\n相比传统 MyBatis，MP 提供了：\n- 自动 CRUD\n- 条件构造器\n- 分页插件\n- 代码生成器\n\n## 常用操作\n\n### 分页查询\n\n```java\nPage<User> page = new Page<>(1, 10);\nuserMapper.selectPage(page, wrapper);\n```',
 'MyBatis-Plus 实战经验分享，包括分页、条件查询等常用操作。', 1, 76, '["MyBatis-Plus","Java","数据库"]'),

(2, '我的 2026 年度计划', 'my-2026-plan',
 '## 技术目标\n\n1. 深入学习 Spring Cloud\n2. 掌握 Docker 和 K8s\n3. 完善 Growth Platform\n\n## 生活目标\n\n1. 每周运动 3 次\n2. 每月读 2 本书\n3. 早睡早起\n\n新的一年，一起加油！',
 '2026 年的技术成长计划和生活目标。', 0, 0, '["计划","成长"]');

INSERT INTO `timeline_event` (`user_id`, `event_date`, `title`, `description`, `event_type`, `importance`) VALUES
(1, '2025-09-01', '大学毕业', '顺利完成了计算机科学专业的学业，获得学士学位。', 'achievement', 5),
(1, '2025-10-15', '入职第一份工作', '加入了一家互联网公司，担任 Java 开发工程师。', 'work', 4),
(1, '2025-12-01', '开始学习 Spring Boot', '正式开始学习 Spring Boot 框架，为项目做准备。', 'learning', 3),
(1, '2026-01-01', 'Growth Platform 项目启动', '决定搭建个人成长平台，记录自己的成长历程。', 'achievement', 5),
(1, '2026-02-15', '遇到性能难题', '数据库查询性能不理想，开始学习 SQL 优化。', 'challenge', 3),
(2, '2025-06-01', '学会游泳', '经过一个月的练习，终于学会了游泳！', 'achievement', 4),
(2, '2025-11-20', '完成第一个开源项目', '在 GitHub 上发布了第一个开源项目，获得了 50 个 star。', 'achievement', 5);
