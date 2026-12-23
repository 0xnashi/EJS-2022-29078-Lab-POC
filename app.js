const express = require('express');
const ejs = require('ejs');
const path = require('path');

const app = express();
const port = 3000;

// 偽資料：商品 & 使用者
const products = [
  { id: 101, name: 'Cyber Hoodie', price: 1290, tag: '新款上市' },
  { id: 102, name: 'Pentest Keyboard', price: 2890, tag: '熱銷中' },
  { id: 103, name: 'Blue Team Mousepad', price: 790, tag: '限量' },
];

const users = {
  1: {
    id: 1,
    name: 'Alice Chen',
    email: 'alice@example.com',
    tier: 'Gold',
    lastLogin: '2025-11-20 21:37',
    address: '台北市信義區某路 123 號',
  },
  2: {
    id: 2,
    name: 'Bob Lin',
    email: 'bob@example.com',
    tier: 'Silver',
    lastLogin: '2025-11-19 09:12',
    address: '新北市板橋區某街 88 號',
  }
};

// 設定 view engine & 靜態資源
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/static', express.static(path.join(__dirname, 'public')));

// 安全首頁
app.get('/', (req, res) => {
  const currentUser = users[1];
  res.render('home', { products, currentUser });
});

// 有漏洞的會員中心 /user?id=1
app.get('/user', (req, res) => {
  const id = req.query.id || '1';
  const user = users[id] || users[1];

  // CVE-2022-29078 注入點
  const options = req.query.settings || {};

  // ⭐ 用 try/catch 包 EJS 渲染，避免靶機 crash
  try {
    ejs.renderFile(
      path.join(__dirname, 'views', 'user.ejs'),
      { user },
      options,
      (err, html) => {
        if (err) {
          console.error("[EJS RENDER ERROR]:", err.message);
          // 重要：不要退出程式、不要 throw，讓靶機保持活著
          return res.status(500).send("Oops! Something went wrong 👀");
        }
        res.send(html);
      }
    );
  } catch (outerErr) {
    // ⭐ 防止 EJS compile-time crash（非常重要）
    console.error("[EJS COMPILE CRASH]:", outerErr.message);
    return res.status(500).send("Internal error (but I'm still alive 😎)");
  }
});

app.listen(port, () => {
  console.log(`Vulnerable app listening at http://localhost:${port}`);
});
