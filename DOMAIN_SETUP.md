# 搬帮网域名配置指南

## 域名信息
- **域名**: bangban.xin
- **目标**: 指向搬帮网网站

## 配置步骤

### 方案 1: 使用 Vercel (推荐)

1. **在 Vercel 部署网站**
   - 访问 https://vercel.com
   - 用 GitHub 账号登录
   - 导入搬帮网代码仓库
   - 部署后会获得 `.vercel.app` 地址

2. **添加自定义域名**
   - 在 Vercel 项目设置中找到 "Domains"
   - 添加 `bangban.xin`
   - Vercel 会提供 DNS 记录（通常是 CNAME 或 A 记录）

3. **在域名服务商配置 DNS**
   - 登录你的域名服务商（阿里云/腾讯云等）
   - 进入 DNS 解析设置
   - 添加 Vercel 提供的记录
   
   **示例记录：**
   ```
   类型: A
   主机记录: @
   记录值: 76.76.21.21
   
   类型: CNAME
   主机记录: www
   记录值: cname.vercel-dns.com
   ```

### 方案 2: 使用 Cloudflare Pages (免费)

1. 注册 Cloudflare 账号
2. 创建 Pages 项目，上传网站文件
3. 在 Cloudflare 添加自定义域名 `bangban.xin`
4. Cloudflare 会自动处理 DNS

### 方案 3: 使用 Netlify

1. 访问 https://app.netlify.com/drop
2. 拖拽网站文件夹上传
3. 在 Site settings → Domain management 添加自定义域名
4. 按提示配置 DNS

## DNS 记录参考

如果你的域名在阿里云/腾讯云，通常需要添加：

| 类型 | 主机记录 | 记录值 | 说明 |
|------|---------|--------|------|
| A | @ | 76.76.21.21 | Vercel 主域名 |
| CNAME | www | cname.vercel-dns.com | www 子域名 |

## 验证配置

配置完成后，等待 DNS 生效（通常 5-30 分钟），然后：

```bash
# 检查 DNS 是否生效
nslookup bangban.xin

# 或访问网站
https://bangban.xin
```

## 注意事项

1. **备案**: 如果使用国内服务器，域名需要备案
2. **HTTPS**: Vercel/Netlify/Cloudflare 都会自动提供 SSL 证书
3. **生效时间**: DNS 传播可能需要几分钟到几小时

## 当前网站文件位置

```
C:\Users\Administrator\.openclaw\workspace\projects\move-help\
├── index.html
├── styles.css
├── app.js
└── package.json
```
