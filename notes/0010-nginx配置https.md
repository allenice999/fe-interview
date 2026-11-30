# nginx配置https

配置https后，默认是http2.0协议，如果没有配置tls证书，则无法开启http2.0

所以，先配置tls证书，采用Let's Encrypt自签名证书

安装certbot自动配置https

```
apt install certbot python3-certbot-nginx
certbot --nginx -d xxx.example.com
```

安装certbot的时候遇到了网络错误：

```
Err:1 http\://security.debian.org/debian-security bullseye-security/main amd64 libpython3.9-minimal amd64 3.9.2-1+deb11u7\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:2 http\://security.debian.org/debian-security bullseye-security/main amd64 python3.9-minimal amd64 3.9.2-1+deb11u7\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:3 http\://security.debian.org/debian-security bullseye-security/main amd64 libsqlite3-0 amd64 3.34.1-3+deb11u1\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:4 http\://security.debian.org/debian-security bullseye-security/main amd64 libpython3.9-stdlib amd64 3.9.2-1+deb11u7\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:5 http\://security.debian.org/debian-security bullseye-security/main amd64 python3.9 amd64 3.9.2-1+deb11u7\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:6 http\://security.debian.org/debian-security bullseye-security/main amd64 python3-cryptography amd64 3.3.2-1+deb11u1\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:7 http\://security.debian.org/debian-security bullseye-security/main amd64 python3-pkg-resources all 52.0.0-4+deb11u2\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:8 http\://security.debian.org/debian-security bullseye-security/main amd64 python3-urllib3 all 1.26.5-1\~exp1+deb11u4\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
Err:9 http\://security.debian.org/debian-security bullseye-security/main amd64 distro-info-data all 0.51+deb11u11\
&#x20; 404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/p/python3.9/libpython3.9-minimal_3.9.2-1%2bdeb11u7_amd64.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/p/python3.9/python3.9-minimal_3.9.2-1%2bdeb11u7_amd64.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/s/sqlite3/libsqlite3-0_3.34.1-3%2bdeb11u1_amd64.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/p/python3.9/libpython3.9-stdlib_3.9.2-1%2bdeb11u7_amd64.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/p/python3.9/python3.9_3.9.2-1%2bdeb11u7_amd64.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/p/python-cryptography/python3-cryptography_3.3.2-1%2bdeb11u1_amd64.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/s/setuptools/python3-pkg-resources_52.0.0-4%2bdeb11u2_all.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/p/python-urllib3/python3-urllib3_1.26.5-1%7eexp1%2bdeb11u4_all.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Failed to fetch http\://security.debian.org/debian-security/pool/updates/main/d/distro-info-data/distro-info-data_0.51%2bdeb11u11_all.deb  404  Not Found [IP: 151.101.194.132 80]\
E: Unable to fetch some archives, maybe run apt-get update or try with --fix-missing?\
```

根因已确认：Debian 11 已于 2026-08-31 结束 LTS。`security.debian.org` 的索引仍指向这些旧版本，但安装包已从线上仓库移除，所以 apt-get update 也无法修复。

短期内可以从 Debian 归档仓库安装 Certbot。

先备份软件源：

```
apt_backup_dir="/root/apt-sources-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$apt_backup_dir"
cp -a /etc/apt/sources.list "$apt_backup_dir/" 2>/dev/null || true
cp -a /etc/apt/sources.list.d "$apt_backup_dir/" 2>/dev/null || true
```
再把 Debian 地址替换为归档地址：
```
for f in /etc/apt/sources.list /etc/apt/sources.list.d/*.list /etc/apt/sources.list.d/*.sources; do
  [ -f "$f" ] || continue
  sed -i \
    -e 's|security.debian.org/debian-security|archive.debian.org/debian-security|g' \
    -e 's|deb.debian.org/debian-security|archive.debian.org/debian-security|g' \
    -e 's|deb.debian.org/debian|archive.debian.org/debian|g' \
    "$f"
done
```
更新并安装：
```
apt-get -o Acquire::Check-Valid-Until=false update
apt-get -o Acquire::Check-Valid-Until=false install -y --fix-missing certbot python3-certbot-nginx
certbot --version
```

`certbot --nginx` 会修改 Nginx 配置文件，而且会直接重载 Nginx。

它通常会做这些事：
1. 完成域名验证并签发证书。
2. 将证书放到 /etc/letsencrypt/live/你的域名/。
3. 在你对应的 server 块中增加 listen 443 ssl 和证书路径。
4. 询问是否把 HTTP 自动跳转到 HTTPS。
5. 执行配置检查并重载 Nginx。
6. 配置自动续期。

```
certbot --nginx -d xxx.example.com
```