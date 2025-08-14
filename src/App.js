import React from "react";
import "./App.css";
import Header from "./Header";
import HeroSection from "./HeroSection";
import TroubleList from "./TroubleList";
import ContentSection from "./ContentSection";
import ContactForm from "./ContactForm";
import Footer from "./Footer";

export default function App() {
  return (
    <div style={{ margin: 0, padding: 0, width: "100%", overflowX: "hidden" }}>
      <Header />
      <HeroSection />
      <TroubleList />
      <ContentSection />
      <ContactForm />
      <Footer />
    </div>
  );
}
