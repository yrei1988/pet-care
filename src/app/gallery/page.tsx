import ShopCarousel from "@/components/ShopCarousel";

export default function GalleryPage() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head reveal on">
          <div>
            <h2>门店环境</h2>
            <p>三张轮播图展示不同区域：前台等待区、洗护区、修剪吹毛区（青蛙主题风格）。</p>
          </div>
        </div>

        <ShopCarousel />

        <div className="hint" style={{ marginTop: 12 }}>
          提示：你可以替换 `public/imagegen/carousel-*.png` 为真实照片（保持 16:9 更好看）。
        </div>
      </div>
    </section>
  );
}

