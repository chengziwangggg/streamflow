# Stream Flow

Stream Flow 的比赛演示网站：观看生活短片、发现画面里的商品，再完成加购、购物袋和模拟结算。页面使用留白、浅色背景和大幅影像呈现 Apple 风格的克制视觉。

## 本地运行

需要 Node.js，无需安装第三方依赖：

```sh
npm start
```

然后打开 <http://127.0.0.1:4173>。

## 体验路径

- 首页或“精选剧场”播放约 20 秒的咖啡短片；播放 3 秒后出现片中灵感入口。
- “选购好物”可查看咖啡杯、咖啡壶的商品详情和容量规格。
- 购物袋支持规格区分、数量调整、移除和本地保存。
- 结算页面仅用于演示，不收款、不生成真实订单。
- 页面适配手机和桌面浏览器。

短片来自 Mikhail Nilov / Pexels，出处与许可见 [`public/videos/SOURCE.md`](public/videos/SOURCE.md)。商品、价格和交易均为演示内容。原始策划案和 PPT 位于 `assets/`，仅保留在本地，不会由 Pages 工作流发布。

## 发布到 GitHub Pages

仓库已经附带 GitHub Actions 发布工作流。把项目推送到 GitHub 仓库的 `main` 分支后，在仓库 **Settings → Pages → Build and deployment** 中将来源设为 **GitHub Actions**。后续每次推送 `main` 都会自动更新网站；运行结果和公开网址会显示在 Actions 任务和 Pages 设置中。

此演示是纯静态网站，不需要服务器、密钥或支付配置。
