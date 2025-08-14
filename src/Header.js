import React, { useState, useEffect } from "react";
import "./App.css";
import { FaBars, FaTimes } from "react-icons/fa"; 

const HEADER_HEIGHT = 70;
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: HEADER_HEIGHT,
        backgroundColor: "#894016ff",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        zIndex: 10000,
      }}
    >
      <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        ゼロから始める起業講座
      </div>

      {!isMobile && (
        <nav style={{ display: "flex", gap: "15px" }}>
          <a href="#top" style={{ color: "white", textDecoration: "none" }}>トップ</a>
          <a href="#features" style={{ color: "white", textDecoration: "none" }}>特徴</a>
          <a href="#contact" style={{ color: "white", textDecoration: "none" }}>お問い合わせ</a>
        </nav>
      )}

      {isMobile && (
        <div onClick={() => setIsOpen(!isOpen)} style={{ fontSize: "1.5rem", cursor: "pointer", zIndex: 10001 }}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      )}

      {isMobile && isOpen && (
        <div
          style={{
            position: "fixed",
            top: HEADER_HEIGHT,
            left: 0,
            width: "100%",
            backgroundColor: "#894016ff",
            display: "flex",
            flexDirection: "column",
            padding: "10px 20px",
            boxSizing: "border-box",
            zIndex: 9999,
          }}
        >
          <a href="#top" style={{ color: "white", padding: "10px 0", textDecoration: "none" }} onClick={() => setIsOpen(false)}>トップ</a>
          <a href="#features" style={{ color: "white", padding: "10px 0", textDecoration: "none" }} onClick={() => setIsOpen(false)}>特徴</a>
          <a href="#contact" style={{ color: "white", padding: "10px 0", textDecoration: "none" }} onClick={() => setIsOpen(false)}>お問い合わせ</a>
        </div>
      )}
    </header>
  );
}

export default Header;
