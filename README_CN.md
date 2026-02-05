# 🧧 春节高情商护体神器

<div align="center">

![Spring Festival](https://img.shields.io/badge/节日-春节-red?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google)

**专治长辈灵魂拷问：单身、红包、孩子… 10 秒生成完美回复**

[在线体验](#) | [快速开始](#-快速开始) | [功能特点](#-功能特点)

</div>

---

## 📖 项目简介

春节回家最怕什么？**亲戚的灵魂拷问！**

- "什么时候结婚啊？"
- "工资多少啊？"
- "什么时候要孩子？"
- "怎么还不买房？"

这个应用利用 **Google Gemini AI** 智能生成高情商回复，帮你优雅化解尴尬场面！

## ✨ 功能特点

- 🎯 **智能生成**：基于 Gemini AI 生成自然、得体的回复
- 🎨 **多种风格**：幽默风趣、礼貌客气、温柔体贴、反问技巧
- 👥 **对象识别**：针对不同关系（父母、长辈、同辈）调整话术
- 💡 **使用建议**：不仅给回复，还告诉你怎么说效果更好
- 📱 **响应式设计**：手机、平板、电脑完美适配
- 🎨 **精美 UI**：春节主题配色，使用体验流畅

## 🚀 快速开始

### 前置要求

- Node.js 18.x 或更高版本
- npm 或 yarn 包管理器
- Gemini API Key（免费获取）

### 安装步骤

1. **克隆仓库**

```bash
git clone https://github.com/Houchang0537/春节高情商护体神器.git
cd 春节高情商护体神器
```

2. **安装依赖**

```bash
npm install
```

3. **配置 API Key**

```bash
# 复制环境变量模板
cp .env.example .env.local

# 编辑 .env.local，填入你的 Gemini API Key
# VITE_GEMINI_API_KEY=你的API密钥
```

📌 获取 API Key：访问 [Google AI Studio](https://aistudio.google.com/app/apikey)

4. **启动开发服务器**

```bash
npm run dev
```

5. **访问应用**

打开浏览器访问：`http://localhost:3000`

### 生产构建

```bash
npm run build
npm run preview
```

## 🛠️ 技术栈

- **前端框架**：React 19.2.4
- **开发工具**：Vite 6.2.0
- **编程语言**：TypeScript 5.8.2
- **样式方案**：Tailwind CSS (CDN)
- **AI 服务**：Google Gemini API
- **字体**：Plus Jakarta Sans + Material Symbols

## 📁 项目结构

```
春节高情商护体神器/
├── .env.example        # 环境变量模板
├── .env.local          # 本地环境变量（需自行创建，不上传到 Git）
├── .gitignore          # Git 忽略配置
├── index.html          # HTML 入口
├── index.css           # 全局样式
├── index.tsx           # React 应用入口
├── App.tsx             # 主应用组件
├── types.ts            # TypeScript 类型定义
├── constants.tsx       # 常量配置（问题、风格、对象）
├── vite.config.ts      # Vite 配置
├── tsconfig.json       # TypeScript 配置
├── package.json        # 项目依赖
├── services/
│   └── geminiService.ts # Gemini API 调用封装
└── README.md           # 项目说明文档
```

## 🎨 功能演示

### 主页面
- 选择亲戚问题类型
- 选择回复风格
- 选择对方身份（可选）
- 一键生成回复

### 结果页面
- 显示生成的回复内容
- 提供使用建议
- 一键复制
- 分享功能

## ⚙️ 配置说明

### 环境变量

| 变量名 | 说明 | 必填 |
|--------|------|------|
| `VITE_GEMINI_API_KEY` | Google Gemini API 密钥 | ✅ |

### 自定义配置

编辑 `constants.tsx` 可以自定义：
- 问题类型列表
- 回复风格选项
- 对象关系选项
- 加载提示文案

## 🔒 安全提示

⚠️ **重要**：请勿将包含真实 API Key 的 `.env.local` 文件上传到 GitHub 或任何公开平台！

- `.gitignore` 已配置忽略 `*.local` 文件
- 使用 `.env.example` 作为模板分享
- 生产环境建议使用服务端代理保护 API Key

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 开源协议

本项目采用 MIT 协议 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [Google Gemini AI](https://ai.google.dev/) - 提供强大的 AI 能力
- [React](https://react.dev/) - 前端框架
- [Vite](https://vitejs.dev/) - 构建工具
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架

## 📮 联系方式

如有问题或建议，欢迎通过以下方式联系：

- 提交 [Issue](https://github.com/你的用户名/春节高情商护体神器/issues)
- 发送邮件至：your-email@example.com

---

<div align="center">

**愿大家都能过个清净、舒心、快乐的平安年！** 🎊

如果这个项目对你有帮助，欢迎给个 ⭐ Star！

</div>
