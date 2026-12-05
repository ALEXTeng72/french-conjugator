# 法语动词变位

手机可安装的网页应用（PWA）：变位查询、填空/闪卡背诵、错题本、间隔复习、法语发音。离线可用。

## 文件
- `index.html` 变位引擎和查询界面
- `study.js` 背诵、间隔复习、发音
- `sw.js` 离线缓存；`manifest.webmanifest`、`icon.png` 安装到主屏幕

## 本地试用
`python3 -m http.server 8000`，浏览器打开 http://localhost:8000

## 上传 Git 并发布到手机
1. 在 GitHub 新建仓库 `french-conjugator`（公开）。
2. 在本文件夹执行：
   `git init && git add . && git commit -m "init" && git branch -M main`
   `git remote add origin https://github.com/你的用户名/french-conjugator.git && git push -u origin main`
3. 仓库 Settings → Pages → Branch 选 `main` / root → Save。
4. 约一分钟后访问 `https://你的用户名.github.io/french-conjugator/`。

## 装到手机
- iPhone：用 Safari 打开链接 → 分享 → 添加到主屏幕。
- 安卓：用 Chrome 打开链接 → 菜单 → 安装应用 / 添加到主屏幕。
- 装好后先联网打开一次，之后离线也能用。离线发音需在系统设置里先下载法语语音。

## 更新
改代码后 `git push`，手机联网打开时会自动拿到新版本。背诵记录存在手机本地，不会因更新丢失。
