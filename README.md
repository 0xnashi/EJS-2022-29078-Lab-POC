# EJS CVE-2022-29078 Training App

這是一個刻意保留 EJS `outputFunctionName` 注入漏洞的練習環境，
用來模擬 CVE-2022-29078 (RCE via EJS options injection)。

## 啟動方式
```bash
docker build -t ejs-cve-2022-29078 .
docker run --rm -p 3000:3000 --name ejs-poc ejs-cve-2022-29078
