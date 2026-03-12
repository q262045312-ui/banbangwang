# GitHub Actions 自动部署配置

## 功能
每次推送代码到 GitHub 时，自动部署到阿里云服务器。

## 配置步骤

### 1. 创建 GitHub 仓库

```bash
cd C:\Users\Administrator\.openclaw\workspace\projects\move-help
git remote add origin https://github.com/你的用户名/banbangwang.git
git branch -M main
git push -u origin main
```

### 2. 配置 GitHub Secrets

在 GitHub 仓库页面：
**Settings → Secrets and variables → Actions → New repository secret**

添加以下 3 个 Secrets：

| Secret Name | 说明 | 示例值 |
|-------------|------|--------|
| `ALIYUN_HOST` | 服务器 IP 地址 | `123.45.67.89` |
| `ALIYUN_USER` | SSH 用户名 | `root` |
| `ALIYUN_SSH_KEY` | SSH 私钥 | 见下方生成步骤 |

### 3. 生成 SSH 密钥对

在阿里云服务器上执行：

```bash
# 生成密钥（如果还没有）
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github_actions

# 查看公钥
cat ~/.ssh/github_actions.pub
# 复制这行内容，添加到 ~/.ssh/authorized_keys

# 查看私钥
cat ~/.ssh/github_actions
# 复制全部内容，作为 ALIYUN_SSH_KEY 的值
```

### 4. 添加公钥到服务器

```bash
# 在服务器上执行
cat ~/.ssh/github_actions.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

### 5. 测试自动部署

本地修改代码并推送：

```bash
git add .
git commit -m "Update website content"
git push origin main
```

然后到 GitHub 仓库页面查看：
**Actions** 标签页 → 查看部署进度

---

## 部署流程说明

```
本地代码修改
    ↓
git push origin main
    ↓
GitHub Actions 触发
    ↓
1. 检出代码
2. 安装依赖（如有）
3. 构建（如有）
4. SCP 上传到阿里云
5. 重启 Nginx
    ↓
网站自动更新 🎉
```

---

## 常见问题

### 部署失败：Permission denied

检查：
1. SSH 密钥是否正确添加到 GitHub Secrets
2. 公钥是否正确添加到服务器的 `~/.ssh/authorized_keys`
3. 服务器目录权限：`chmod 755 /var/www/banbangwang`

### 部署成功但网站没更新

检查：
1. Nginx 配置是否正确
2. 网站根目录路径是否正确
3. 浏览器缓存：按 `Ctrl+F5` 强制刷新

### 只想部署特定文件

修改 `.github/workflows/deploy.yml` 中的 `source`：

```yaml
source: "./index.html,./styles.css,./app.js"
```

---

## 手动触发部署

在 GitHub 仓库页面：
**Actions → Deploy to Alibaba Cloud → Run workflow**

可以手动选择分支并触发部署。

---

## 添加部署通知（可选）

### 钉钉通知

在 `deploy.yml` 最后添加：

```yaml
    - name: Send notification to DingTalk
      if: success()
      run: |
        curl -X POST ${{ secrets.DINGTALK_WEBHOOK }} \
          -H 'Content-Type: application/json' \
          -d '{"msgtype": "text", "text": {"content": "搬帮网部署成功！https://bangban.xin"}}'
```

然后在 Secrets 中添加 `DINGTALK_WEBHOOK`。
