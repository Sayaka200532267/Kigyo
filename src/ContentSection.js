import React from "react";
import "./App.css";


function ContentSection() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section style={{ padding: '20px' }}>
      {/* PCまとめタイトル */}
      {!isMobile && (
        <h3 style={{ fontSize: '1.8rem', marginTop: '40px', marginBottom: '30px', textAlign: 'center' }}>
          Before（受講前） / After（受講後）
        </h3>
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap',
          textAlign: 'left',
          fontSize: '18px',
          marginTop: '0'
        }}
      >
        {/* Before */}
        <div
          style={{
            width: isMobile ? '100%' : '400px',
            backgroundColor: '#e8f0fe',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            marginBottom: isMobile ? '20px' : '0'
          }}
        >
          {isMobile && (
            <h4 style={{ borderBottom: '2px solid #004080', paddingBottom: '8px', marginBottom: '15px' }}>
              Before（受講前）
            </h4>
          )}
          <ul style={{ listStyleType: 'none', paddingLeft: '20px', margin: 0, lineHeight: '2' }}>
            <li>パソコンに苦手意識</li>
            <li>SNS発信が怖い</li>
            <li>商品がない</li>
            <li>何から始めたらいいか不明</li>
          </ul>
        </div>

        {/* After */}
        <div
          style={{
            width: isMobile ? '100%' : '400px',
            backgroundColor: '#dff6e0',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            marginBottom: isMobile ? '20px' : '0'
          }}
        >
          {isMobile && (
            <h4 style={{ borderBottom: '2px solid #008000', paddingBottom: '8px', marginBottom: '15px' }}>
              After（受講後）
            </h4>
          )}
          <ul style={{ listStyleType: 'none', paddingLeft: '20px', margin: 0, lineHeight: '2' }}>
            <li>パソコンやLINE・Canvaをひとりで使いこなせる</li>
            <li>自分の想いを自然にSNSで発信できる</li>
            <li>しっかり価値が伝わる商品が完成</li>
            <li>起業ステップが明確になり迷わず進める</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ContentSection;
