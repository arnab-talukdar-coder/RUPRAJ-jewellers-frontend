import React, { useState } from "react";
import {
  MessageCircle,
  Instagram,
  X,
} from "lucide-react";

import "./FloatingWhatsApp.css";

const FloatingWhatsApp = () => {
  const [open, setOpen] = useState(false);

  const phoneNumber = "917980791710";

  const message =
    "Hello Rupraj Jewellers, I would like to know more about your collections.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  const instagramUrl =
    "https://www.instagram.com/ruprajjewellers/";

  return (
    <div className="chat-widget">
      {/* CHAT BOX */}
      <div className={`chat-popup ${open ? "show" : ""}`}>

        {/* WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="chat-option"
        >
          <div className="icon whatsapp">
            <MessageCircle size={20} />
          </div>

          <div>
            <h4>WhatsApp</h4>
            <span>Contact us directly</span>
          </div>
        </a>

        {/* FACEBOOK */}
        <a
          href="https://www.facebook.com/profile.php?id=61556521071538"
          target="_blank"
          rel="noopener noreferrer"
          className="chat-option"
        >
          <div className="icon facebook">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0022 12z" />
            </svg>
          </div>

          <div>
            <h4>Facebook</h4>
            <span>Follow our latest updates</span>
          </div>
        </a>

        {/* Instagram */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="chat-option"
        >
          <div className="icon instagram">
            <Instagram size={20} />
          </div>

          <div>
            <h4>Instagram</h4>
            <span>Visit our profile</span>
          </div>
        </a>
      </div>

      {/* FLOATING BUTTON */}
      <button
        className={`floating-button ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={30} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default FloatingWhatsApp;