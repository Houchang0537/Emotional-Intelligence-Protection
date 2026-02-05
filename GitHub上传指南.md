# 📤 GitHub 上传指南

本指南将帮助你将项目上传到 GitHub。

## ✅ 已准备好的文件

- ✅ `.env.example` - API Key 模板（安全）
- ✅ `.gitignore` - 已配置忽略敏感文件
- ✅ `README_CN.md` - 中文项目说明文档
- ✅ `LICENSE` - MIT 开源协议
- ✅ 所有源代码文件

**重要**：`.env.local`（包含你的真实 API Key）**不会**被上传！

---

## 🚀 方案 1：使用 GitHub Desktop（推荐，最简单）

### 1. 安装 GitHub Desktop

下载地址：https://desktop.github.com/

### 2. 登录 GitHub 账号

打开 GitHub Desktop，点击 "File" → "Options" → "Accounts"，登录你的 GitHub 账号

### 3. 添加本地仓库

1. 点击 "File" → "Add local repository"
2. 选择项目路径：`C:\Users\user\Downloads\web\春节高情商护体神器-2`
3. 如果提示 "This directory does not appear to be a Git repository"，点击 "create a repository"

### 4. 配置仓库信息

- **Name**: `spring-festival-eq-tool` 或你喜欢的名称
- **Description**: 春节高情商护体神器 - AI 驱动的灵魂拷问回复生成器
- **Keep this code private**: 根据需要选择（建议公开）
- ✅ **勾选** "Initialize this repository with a README"（可选，我们已有 README）

### 5. 提交更改

1. 在左侧选择要提交的文件（应该自动选中所有文件）
2. 在下方填写提交信息：
   - **Summary**: `初始提交：春节高情商护体神器`
   - **Description**: `完整的前端应用，基于 React + Gemini AI`
3. 点击 "Commit to main"

### 6. 发布到 GitHub

1. 点击右上角 "Publish repository"
2. 填写仓库信息：
   - **Name**: `spring-festival-eq-tool`
   - **Description**: 春节高情商护体神器
   - **Keep this code private**: 取消勾选（公开项目）
3. 点击 "Publish repository"

✅ **完成！** 你的代码已经在 GitHub 上了！

---

## 🚀 方案 2：使用命令行（需要先安装 Git）

### 1. 安装 Git

下载地址：https://git-scm.com/download/win

安装时选择默认选项即可。

### 2. 配置 Git 用户信息

打开命令行（CMD 或 PowerShell），执行：

```bash
git config --global user.name "你的用户名"
git config --global user.email "your-email@example.com"
```

### 3. 初始化 Git 仓库

```bash
cd C:\Users\user\Downloads\web\春节高情商护体神器-2
git init
```

### 4. 添加所有文件到暂存区

```bash
git add .
```

### 5. 提交更改

```bash
git commit -m "初始提交：春节高情商护体神器"
```

### 6. 在 GitHub 创建远程仓库

1. 访问：https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `spring-festival-eq-tool`
   - **Description**: 春节高情商护体神器 - AI 驱动的灵魂拷问回复生成器
   - **Public** 或 **Private**：根据需要选择
   - **不要**勾选 "Initialize this repository with a README"（我们已经有了）
3. 点击 "Create repository"

### 7. 关联远程仓库并推送

GitHub 会显示类似以下命令，复制并在命令行中执行：

```bash
git remote add origin https://github.com/你的用户名/spring-festival-eq-tool.git
git branch -M main
git push -u origin main
```

✅ **完成！**

---

## 🔒 安全检查清单

在上传前，请确认：

- ✅ `.gitignore` 包含 `*.local` 规则
- ✅ `.env.local` 不在 Git 追踪中
- ✅ `.env.example` 不包含真实 API Key
- ✅ 没有其他敏感信息（密码、私钥等）

你可以运行以下命令查看将要上传的文件：

```bash
git status
```

确保 `.env.local` **不在**列表中！

---

## 📝 上传后的操作

### 1. 更新 README 中的链接

编辑 `README_CN.md`，替换以下占位符：

- `你的用户名` → 你的 GitHub 用户名
- `your-email@example.com` → 你的邮箱（可选）

### 2. 添加项目主题标签

在 GitHub 仓库页面，点击 "About" 旁边的齿轮图标，添加标签：

```
react, typescript, vite, gemini-ai, chinese-new-year, chatbot, ai
```

### 3. 分享你的项目

仓库地址：`https://github.com/你的用户名/spring-festival-eq-tool`

---

## 🎉 恭喜！

你的项目已成功上传到 GitHub！现在其他人可以：

- ⭐ Star 你的项目
- 🍴 Fork 并改进
- 📥 克隆到本地使用
- 🐛 提交 Issue 和 Pull Request

需要帮助？随时在 GitHub Issues 中提问！
