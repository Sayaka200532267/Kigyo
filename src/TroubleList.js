import React from "react";
import { FaLine, FaVideo, FaClipboardList, FaHandsHelping } from "react-icons/fa";
import "./App.css";

function TroubleList() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const supportItems = [
    { icon: <FaLine size={60} color="#00c300" />, text: "LINE公式アカウントの作り方" },
    { icon: null, text: "Canvaでバナーや資料の作成" },
    { icon: <FaVideo size={60} color="#f44" />, text: "Zoom・予約・フォームの設定" },
    { icon: <FaClipboardList size={60} color="#fa0" />, text: "セールス動線の作成（UTAGEなど）" },
    { icon: <FaHandsHelping size={60} color="#888" />, text: "代行プランもあり" },
  ];

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px" }}>
      <section id="problems" className="mb-5">
        {/* タイトル */}
        <h2
          style={{
            fontSize: "2.2rem",
            fontWeight: "700",
            textAlign: "center",
            whiteSpace: isMobile ? "pre-line" : "normal",
          }}
        >
          {isMobile ? "こんなお悩み\nありませんか？" : "こんなお悩みありませんか？"}
        </h2>

        {/* お悩みリスト */}
        <ul
          style={{
            fontSize: "1.2rem",
            lineHeight: 1.6,
            marginTop: "20px",
            padding: 0,
            listStyle: "none",
            textAlign: "center",
          }}
        >
          <li style={{ marginBottom: isMobile ? "15px" : "20px" }}>
            <span>パソコンやツールが苦手で、</span>
            <span style={{ display: isMobile ? "block" : "inline" }}>
              何から始めていいかわからない
            </span>
          </li>
          <li style={{ marginBottom: isMobile ? "15px" : "20px" }}>自分にも起業なんてできるのか不安</li>
          <li style={{ marginBottom: isMobile ? "15px" : "20px" }}>
            <span>SNSやLINE、Canva、Zoom…</span>
            <span style={{ display: isMobile ? "block" : "inline" }}>
              誰かに教えてもらいながらやりたい
            </span>
          </li>
          <li style={{ marginBottom: isMobile ? "15px" : "20px" }}>一度始めたけど途中で止まってしまった</li>
          <li>自分らしく働ける形を見つけたい</li>
        </ul>

        {/* サポート内容タイトル */}
        <h3 style={{ fontSize: "1.8rem", marginTop: "40px", marginBottom: "20px", textAlign: "center" }}>
          サポート内容
        </h3>

        {/* サポート内容グリッド */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            gap: "20px",
            maxWidth: "700px",
            margin: "0 auto",
            fontSize: "18px",
          }}
        >
          {supportItems.map((item, index) => {
            const isLast = index === supportItems.length - 1;
            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  minHeight: "80px",
                  gridColumn: !isMobile && isLast ? "span 2" : "auto",
                  justifyContent: !isMobile && isLast ? "center" : "flex-start",
                }}
              >
                {item.icon}
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default TroubleList;
