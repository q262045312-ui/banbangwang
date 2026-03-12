# 搬帮网 - 阿里云部署指南

## 服务器信息
- **域名**: bangban.xin
- **服务器**: 阿里云 ECS
- **Web 根目录**: `/var/www/banbangwang`

---

## 部署步骤

### 1. 连接服务器

```bash
ssh root@你的服务器IP
```

### 2. 一键部署

在服务器上执行：

```bash
# 下载部署脚本
curl -O https://raw.githubusercontent.com/你的用户名/banbangwang/main/deploy.sh
chmod +x deploy.sh
./deploy.sh
```

或者手动执行以下步骤：

### 3. 手动部署

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Nginx
sudo apt install -y nginx

# 创建网站目录
sudo mkdir -p /var/www/banbangwang
sudo chown -R $USER:$USER /var/www/banbangwang
```

### 4. 上传网站文件

**从 Windows 上传：**

使用 PowerShell 或 CMD：

```powershell
# 使用 scp 上传
scp -r C:\Users\Administrator\.openclaw\workspace\projects\move-help\* root@你的服务器IP:/var/www/banbangwang/
```

或者使用 FTP 工具（FileZilla、WinSCP）上传到 `/var/www/banbangwang/`

### 5. 配置 Nginx

创建配置文件：

```bash
sudo nano /etc/nginx/sites-available/banbangwang
```

粘贴以下内容：

```nginx
server {
    listen 80;
    server_name bangban.xin www.bangban.xin;
    
    root /var/www/banbangwang;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

启用站点：

```bash
sudo ln -s /etc/nginx/sites-available/banbangwang /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
```

### 6. 配置 DNS

在阿里云控制台：

1. 进入 **云解析 DNS**
2. 找到域名 `bangban.xin`
3. 添加以下记录：

| 类型 | 主机记录 | 解析线路 | 记录值 | TTL |
|------|---------|---------|--------|-----|
| A | @ | 默认 | 你的服务器IP | 10分钟 |
| A | www | 默认 | 你的服务器IP | 10分钟 |

### 7. 配置 HTTPS (SSL证书)

```bash
# 安装 Certbot
sudo apt install -y certbot python3-certbot-nginx

# 申请证书
sudo certbot --nginx -d bangban.xin -d www.bangban.xin

# 自动续期测试
sudo certbot renew --dry-run
```

---

## 文件清单

确保服务器上有以下文件：

```
/var/www/banbangwang/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── app.js          # 交互脚本
└── ...             # 其他资源
```

---

## 常用命令

```bash
# 测试 Nginx 配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx

# 查看 Nginx 状态
sudo systemctl status nginx

# 查看访问日志
sudo tail -f /var/log/nginx/access.log

# 查看错误日志
sudo tail -f /var/log/nginx/error.log
```

---

## 备案提醒

⚠️ **重要**: 使用阿里云国内服务器，域名必须完成 **ICP 备案** 才能访问！

备案流程：
1. 登录阿里云备案系统
2. 填写网站信息
3. 上传身份证照片
4. 等待审核（约 7-20 个工作日）

备案完成前，可以通过服务器 IP 地址临时访问网站。

---

## 访问网站

- HTTP: http://bangban.xin
- HTTPS: https://bangban.xin (配置 SSL 后)

---

## 故障排查

**网站无法访问？**

1. 检查 Nginx 是否运行：`sudo systemctl status nginx`
2. 检查防火墙：`sudo ufw status`
3. 检查 DNS 解析：`nslookup bangban.xin`
4. 检查安全组：阿里云控制台 → 安全组 → 放行 80/443 端口

**样式或脚本加载失败？**

检查文件权限：
```bash
sudo chown -R www-data:www-data /var/www/banbangwang
sudo chmod -R 755 /var/www/banbangwang
```
