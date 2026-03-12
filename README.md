# 搬帮网 - 短程搬运互助平台

![Deploy Status](https://github.com/你的用户名/banbangwang/actions/workflows/deploy.yml/badge.svg)

🌐 **网站地址**: https://bangban.xin

## 关于项目

搬帮网是一个基于互助经济的短程搬运平台，连接需要搬运服务的人和愿意提供帮助的附近居民。

### 核心功能
- 📦 发布搬运任务
- 🔍 浏览附近任务
- 💰 悬赏互助模式
- ⭐ 信用评价体系

## 技术栈

- HTML5 + CSS3 + JavaScript
- 响应式设计（支持移动端）
- Nginx 服务器
- 部署于阿里云

## 本地开发

```bash
# 克隆仓库
git clone https://github.com/你的用户名/banbangwang.git
cd banbangwang

# 启动本地服务器
python -m http.server 3000
# 或
npx serve .

# 访问 http://localhost:3000
```

## 自动部署

本项目使用 GitHub Actions 实现自动部署：

1. 推送代码到 `main` 分支
2. GitHub Actions 自动触发
3. 代码自动部署到阿里云服务器
4. Nginx 自动重启

查看部署状态：[Actions 页面](https://github.com/你的用户名/banbangwang/actions)

## 项目结构

```
.
├── index.html          # 主页面
├── styles.css          # 样式文件
├── app.js              # 交互逻辑
├── nginx.conf          # Nginx 配置
├── deploy.sh           # 部署脚本
├── DEPLOY.md           # 部署指南
└── .github/
    └── workflows/
        └── deploy.yml  # GitHub Actions 配置
```

## 配置说明

### 环境变量（GitHub Secrets）

| 变量名 | 说明 |
|--------|------|
| `ALIYUN_HOST` | 阿里云服务器 IP |
| `ALIYUN_USER` | SSH 用户名（通常是 root）|
| `ALIYUN_SSH_KEY` | SSH 私钥 |

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎提交 Issue 或 Pull Request。

---

Made with ❤️ by 搬帮网团队
