# Growth Platform - 项目开发规范

## 项目概述

Growth Platform 是一个基于 Spring Boot 3 + MyBatis-Plus 的个人成长平台，包含用户系统、日记、博客、成长时间线和 AI 对话功能。

## Skills 使用规范

本项目已安装 22 个 skills，覆盖完整开发流程。每次任务必须按以下流程选择并加载对应 skill。

### 核心工作流

```
开始任务 → using-superpowers → brainstorming(创意) / writing-plans(计划)
  → using-git-worktrees(隔离环境) → TDD/执行 → 验证
  → code-review → finishing-a-development-branch(收尾)
```

### Skill 速查表

| 阶段 | Skill | 何时使用 |
|------|-------|----------|
| **启动** | `using-superpowers` | 每次对话开始时加载，建立上下文 |
| **创意/需求** | `brainstorming` | 在开始任何创意工作前——创建功能、构建组件、添加功能或修改行为前必须使用 |
| **规划** | `writing-plans` | 有规格或需求文档时，在写代码前编写实施计划 |
| **执行计划** | `executing-plans` | 当有现成的书面实施计划要在一个独立 session 中执行时 |
| **并行开发** | `dispatching-parallel-agents` | 面对 2+ 个独立任务，可以并行无状态依赖工作 |
| **子代理开发** | `subagent-driven-development` | 在*当前* session 中执行含独立任务的实施计划 |
| **工作区隔离** | `using-git-worktrees` | 开始需要与当前工作区隔离的新功能工作前 |
| **TDD** | `test-driven-development` | 实现任何特性或 bug 修复前，先写测试 |
| **项目管理** | `planning-with-files` / `planning-with-files-zh` | 组织并跟踪多步骤项目进度（中文项目使用 `-zh` 版本） |
| **调试** | `systematic-debugging` | 遇到任何 bug、测试失败或意外行为时，在提议修复前 |
| **UI/UX 设计** | `ui-ux-pro-max` | 涉及 UI 结构、视觉设计、交互模式或用户体验质量时 |
| **请求审查** | `requesting-code-review` | 完成任务、实现主要功能或合并前，创建子代理审查代码 |
| **接收审查** | `receiving-code-review` | 收到代码审查反馈后，在实施建议前——尤其是反馈不清楚或有技术疑问时 |
| **完成分支** | `finishing-a-development-branch` | 实现完成、测试通过后，决定如何合并/提 PR |
| **验证** | `verification-before-completion` | 声称工作完成、修复通过或测试通过前，运行验证命令确认 |
| **技能编写** | `writing-skills` | 创建新 skill、编辑已有 skill 或验证 skill 工作正常时 |

### 多语言规划

`planning-with-files` 提供多语言版本：
- `planning-with-files-zh` — 简体中文（推荐本项目使用）
- `planning-with-files-zht` — 繁體中文
- `planning-with-files-es` — Español
- `planning-with-files-de` — Deutsch
- `planning-with-files-ar` — العربية

### 调试规范

1. 发现 bug 时先加载 `systematic-debugging`
2. 系统化收集证据，不要随机修复
3. 定位根因后再实施修复
4. 修复后运行 `verification-before-completion` 确认

### 代码审查规范

1. 实现完成后加载 `requesting-code-review`
2. 创建独立子代理进行审查（不共享当前 session 上下文）
3. 收到 feedback 后加载 `receiving-code-review`
4. 技术评估后再实施，不盲目照做

### UI/UX 规范

涉及前端界面时：
1. 加载 `ui-ux-pro-max`
2. 使用 Quick Reference 中的优先级检查（可访问性 > 交互 > 性能 > 样式 > 布局 > 排版 > 动画 > 表单 > 导航 > 图表）
3. 遵守 Pre-Delivery Checklist

## 技术栈

- **后端**: Java 17, Spring Boot 3, Spring Security, MyBatis-Plus
- **数据库**: MySQL 8 (growth_platform)
- **API 文档**: Knife4j
- **认证**: JWT
- **AI**: 阿里通义千问 DashScope SDK
