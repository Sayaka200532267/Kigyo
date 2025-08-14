import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import "./App.css";


function ContactForm() {
  const [state, handleSubmit] = useForm("xwpqykbw");

  if (state.succeeded) {
    return (
      <section
        id="contact"
        style={{
          maxWidth: "500px",
          margin: "40px auto",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "8px",
          textAlign: "center",
          fontSize: "1.2rem",
          color: "#007BFF",
          fontWeight: "600",
        }}
      >
        <p>送信ありがとうございました！</p>
      </section>
    );
  }

  return (
    <section
      id="contact"
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "20px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
        boxSizing: "border-box",
      }}
    >
      <h2>お問い合わせ</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <label htmlFor="email">Email Address</label>
        <input id="email" type="email" name="email" style={{ padding: "8px", fontSize: "1rem" }} />
        <ValidationError prefix="Email" field="email" errors={state.errors} />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" style={{ padding: "8px", fontSize: "1rem", minHeight: "100px" }} />
        <ValidationError prefix="Message" field="message" errors={state.errors} />

        <button
          type="submit"
          disabled={state.submitting}
          style={{
            padding: "10px",
            backgroundColor: "#90360dff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontSize: "1rem",
          }}
        >
          送信
        </button>
      </form>
    </section>
  );
}
export default ContactForm;
