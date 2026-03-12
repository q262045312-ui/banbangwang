# GitHub 自动部署 - 完整命令

## 前置要求
1. 已注册 GitHub 账号: https://github.com/signup
2. 已安装 Git（Windows 通常自带）

---

## 第一步：创建 GitHub 仓库

### 方法 A：网页创建（推荐）

1. 访问 https://github.com/new
2. Repository name: `banbangwang`
3. Description: `搬帮网 - 短程搬运互助平台`
4. 选择 **Public**（公开）
5. 勾选 **Add a README file**
6. 点击 **Create repository**

### 方法 B：命令行创建

```bash
# 安装 GitHub CLI（如果还没安装）
winget install GitHub.cli

# 登录 GitHub
gh auth login

# 创建仓库
cd C:\Users\Administrator\.openclaw\workspace\projects\move-help
gh repo create banbangwang --public --source=. --remote=origin --push
```

---

## 第二步：推送代码到 GitHub

### 如果使用方法 A（网页创建）：

```bash
cd C:\Users\Administrator\.openclaw\workspace\projects\move-help

# 添加远程仓库（将 YOUR_USERNAME 替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/banbangwang.git

# 重命名分支为 main
git branch -M main

# 推送代码
git push -u origin main
```

### 如果使用方法 B（命令行创建）：

代码已经自动推送，无需额外操作。

---

## 第三步：配置 GitHub Secrets

### 1. 在服务器上生成 SSH 密钥

SSH 连接到阿里云服务器，执行：

```bash
# 生成 SSH 密钥对
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github_actions

# 查看并添加公钥到 authorized_keys
cat ~/.ssh/github_actions.pub >> ~/.ssh/authorized_keys

# 查看私钥（复制全部内容）
cat ~/.ssh/github_actions
```

**复制输出的私钥内容**（从 `-----BEGIN OPENSSH PRIVATE KEY-----` 到 `-----END OPENSSH PRIVATE KEY-----`）

### 2. 在 GitHub 添加 Secrets

访问: `https://github.com/YOUR_USERNAME/banbangwang/settings/secrets/actions`

点击 **New repository secret**，依次添加：

**Secret 1: ALIYUN_HOST**
- Name: `ALIYUN_HOST`
- Value: `你的服务器IP地址` （例如: `123.45.67.89`）

**Secret 2: ALIYUN_USER**
- Name: `ALIYUN_USER`
- Value: `root`

**Secret 3: ALIYUN_SSH_KEY**
- Name: `ALIYUN_SSH_KEY`
- Value: `刚才复制的私钥内容`

---

## 第四步：测试自动部署

### 本地修改并推送

```bash
cd C:\Users\Administrator\.openclaw\workspace\projects\move-help

# 修改网站内容（例如修改标题）
notepad index.html

# 保存后提交
git add .
git commit -m "Update website title"
git push origin main
```

### 查看部署状态

1. 访问: `https://github.com/YOUR_USERNAME/banbangwang/actions`
2. 查看最新的 workflow run
3. 绿色 ✓ 表示部署成功

---

## 完整命令清单（复制即用）

### 首次设置（一次性）

```powershell
# 进入项目目录
cd C:\Users\Administrator\.openclaw\workspace\projects\move-help

# 设置 Git 用户信息（如果还没设置）
git config --global user.name "你的昵称"
git config --global user.email "你的邮箱@example.com"

# 添加远程仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/banbangwang.git

# 推送代码
git branch -M main
git push -u origin main
```

### 日常开发流程

```powershell
# 1. 修改代码后保存

# 2. 提交更改
cd C:\Users\Administrator\.openclaw\workspace\projects\move-help
git add .
git commit -m "描述你的修改"

# 3. 推送到 GitHub（自动触发部署）
git push origin main

# 4. 等待 1-2 分钟，访问 https://bangban.xin 查看更新
```

---

## 故障排查

### 推送失败：Permission denied

```bash
# 检查远程仓库地址
git remote -v

# 如果错误，重新添加
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/banbangwang.git
```

### 推送失败：rejected

```bash
# 先拉取远程更改
git pull origin main

# 解决冲突后重新推送
git push origin main
```

### 部署失败：SSH 连接失败

1. 检查服务器 IP 是否正确
2. 检查 SSH 密钥是否正确添加到 Secrets
3. 检查服务器是否允许 SSH 连接（端口 22）

---

## 下一步

配置完成后，你可以：
1. 修改网站内容
2. 执行 `git push`
3. 网站自动更新！

需要我帮你配置钉钉/邮件通知吗？
