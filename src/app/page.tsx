import Image from "next/image";

// Force regular import for standard img tag demonstration
// In reality we just reference the path string

export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Image & Font Optimization ❄️</h1>
        <p className="subtitle">Exercise 4: So sánh thẻ &lt;img&gt; thường và Component &lt;Image&gt;</p>
      </header>

      <div className="comparison-grid">
        {/* Standard HTML Image */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Thẻ &lt;img&gt; Chuẩn</h2>
            <p className="card-desc">
              Không tối ưu hóa. Load toàn bộ kích thước ảnh gốc. Gây ra Layout Shift (CLS) nếu không set height cứng.
            </p>
            <div className="labels">
              <span className="badge bad">High CLS</span>
              <span className="badge bad">Slow Load</span>
              <span className="badge bad">No Blur</span>
            </div>
          </div>
          <div className="image-wrapper">
            {/* Standard img tag - accessing file from public folder */}
            <img
              src="/winter.jpg"
              alt="Winter Scenery Standard"
              className="standard-img"
              width="600" // Width hỗ trợ render nhưng không optimize file size
            />
          </div>
        </div>

        {/* Next.js Image Component */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Next.js &lt;Image&gt;</h2>
            <p className="card-desc">
              Tự động tối ưu format (WebP/Avif), resize theo thiết bị, lazy load, và placeholder blur.
            </p>
            <div className="labels">
              <span className="badge good">Zero CLS</span>
              <span className="badge good">Fast Load</span>
              <span className="badge good">Blur Placeholder</span>
            </div>
          </div>
          <div className="image-wrapper">
            {/* Next.js Image component */}
            <Image
              src="/winter.jpg"
              alt="Winter Scenery Optimized"
              width={600}
              height={400}
              style={{
                width: '100%',
                height: 'auto',
              }}
              priority // Tải ngay lập tức vì là ảnh chính (LCP optimization)
            />
          </div>
        </div>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center', color: '#6b7280' }}>
        <p>Font chữ đang hiển thị: <strong>Playfair Display</strong> (Tiêu đề) & <strong>Lato</strong> (Nội dung)</p>
        <p>Được load tối ưu qua <code>next/font/google</code> (Self-hosted automatically)</p>
      </div>
    </div>
  );
}
