#!/bin/bash
# 搬帮网服务器配置脚本
# 在阿里云服务器上执行

echo "=== 开始配置搬帮网服务器 ==="

# 1. 安装 Nginx
echo "[1/6] 安装 Nginx..."
dnf install -y nginx

# 2. 创建网站目录
echo "[2/6] 创建网站目录..."
mkdir -p /var/www/banbangwang

# 3. 设置权限
echo "[3/6] 设置权限..."
chown -R nginx:nginx /var/www/banbangwang
chmod -R 755 /var/www/banbangwang

# 4. 创建 Nginx 配置
echo "[4/6] 创建 Nginx 配置..."
cat > /etc/nginx/conf.d/banbangwang.conf << 'EOF'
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
EOF

# 5. 启动 Nginx
echo "[5/6] 启动 Nginx..."
systemctl start nginx
systemctl enable nginx

# 6. 配置防火墙
echo "[6/6] 配置防火墙..."
firewall-cmd --permanent --add-service=http
firewall-cmd --permanent --add-service=https
firewall-cmd --reload

# 检查文件
echo ""
echo "=== 检查网站文件 ==="
ls -la /var/www/banbangwang/

# 检查 Nginx 状态
echo ""
echo "=== Nginx 状态 ==="
systemctl status nginx --no-pager

echo ""
echo "=== 配置完成 ==="
echo "网站目录: /var/www/banbangwang"
echo "Nginx 配置: /etc/nginx/conf.d/banbangwang.conf"
echo ""
echo "如果文件已上传，请访问: http://bangban.xin"
