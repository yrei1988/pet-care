# BubblePaw Grooming (Next.js)

Next.js App Router + TypeScript 多页面站点（`/`、`/services`、`/pricing`、`/gallery`、`/faq`、`/contact`）。

## 1) 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

生产构建：

```bash
npm run build
npm start
```

## 2) 环境变量（本地，不提交）

创建 `.env`（已被 `.gitignore` 忽略）：

```bash
cp .env.example .env
```

填写：

```bash
OPENAI_API_KEY=your_key_here
OPENAI_BASE_URL=https://api.vectorengine.cn/v1
```

## 3) 生成站点图片资源

当前页面直接读取 `public/` 下静态资源：

- `public/imagegen/carousel-1-reception.png`
- `public/imagegen/carousel-2-wash.png`
- `public/imagegen/carousel-3-groom.png`
- `public/map/map-frogshop.png`

生成轮播图：

```bash
python3 tools/generate_frog_shop_carousel.py
```

生成位置示意图：

```bash
python3 tools/generate_frog_shop_map.py
```

## 4) 安全说明

- 不要把 API Key 写入代码或提交到 Git。
- 不要在聊天记录、截图中暴露 Key（已暴露的 Key 应立即轮换）。

