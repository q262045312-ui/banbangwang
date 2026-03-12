#!/bin/bash

# 搬帮网部署脚本
# 在阿里云服务器上运行

# 配置
DOMAIN="bangban.xin"
WEB_ROOT="/var/www/banbangwang"
NGINX_CONF="/etc/nginx/sites-available/banbangwang"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}=== 搬帮网部署脚本 ===${NC}"

# 1. 更新系统
echo -e "${YELLOW}[1/7] 更新系统...${NC}"
sudo apt update && sudo apt upgrade -y

# 2. 安装 Nginx
echo -e "${YELLOW}[2/7] 安装 Nginx...${NC}"
sudo apt install -y nginx

# 3. 创建网站目录
echo -e "${YELLOW}[3/7] 创建网站目录...${NC}"
sudo mkdir -p $WEB_ROOT
sudo chown -R $USER:$USER $WEB_ROOT

# 4. 复制网站文件（需要手动上传或使用 scp）
echo -e "${YELLOW}[4/7] 请上传网站文件到 $WEB_ROOT${NC}"
echo "使用以下命令从本地上传:"
echo "scp -r C:/Users/Administrator/.openclaw/workspace/projects/move-help/* root@你的服务器IP:$WEB_ROOT/"

# 5. 配置 Nginx
echo -e "${YELLOW}[5/7] 配置 Nginx...${NC}"
sudo tee $NGINX_CONF > /dev/null <<EOF
server {
    listen 80;
    server_name bangban.xin www.bangban.xin;
    
    root /var/www/banbangwang;
    index index.html;
    
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg)\$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# 启用站点
sudo ln -sf $NGINX_CONF /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# 测试 Nginx 配置
sudo nginx -t

# 6. 重启 Nginx
echo -e "${YELLOW}[6/7] 重启 Nginx...${NC}"
sudo systemctl restart nginx
sudo systemctl enable nginx

# 7. 配置防火墙
echo -e "${YELLOW}[7/7] 配置防火墙...${NC}"
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw --force enable

echo -e "${GREEN}=== 部署完成 ===${NC}"
echo ""
echo "网站已部署到: http://bangban.xin"
echo ""
echo "${YELLOW}下一步：配置 HTTPS${NC}"
echo "运行: sudo apt install certbot python3-certbot-nginx"
echo "然后: sudo certbot --nginx -d bangban.xin -d www.bangban.xin"
