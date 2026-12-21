import { useState, useEffect, useRef } from "react";
import { askTomyOracle } from "../services/lunarcanaAi";
import "../styles/CatMascot.css";

function CatMascot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isGrooming, setIsGrooming] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "cat",
      text: "Merhaba gezgin... Aklındaki soruyu fısılda, yıldızların ve kartların rehberliğinde yanıtlayayım. ✦"
    }
  ]);

  const chatEndRef = useRef(null);

  useEffect(() => {
    const startGrooming = () => {
      if (!isOpen) {
        setIsGrooming(true);
        setTimeout(() => setIsGrooming(false), 3400);
      }
    };

    const initialTimer = setTimeout(startGrooming, 4500);
    const interval = setInterval(startGrooming, 14000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const handleToggleChat = () => {
    setIsGrooming(false);
    setIsOpen((prev) => !prev);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const reply = await askTomyOracle(trimmed);
    setMessages((prev) => [...prev, { sender: "cat", text: reply }]);
    setIsTyping(false);
  };

  return (
    <div className="cat-mascot-wrapper">
      {isOpen && (
        <div className="cat-oracle-window">
          <div className="oracle-header">
            <div className="oracle-title">
              <span className="oracle-dot" />
              <span>Lunarcana Oracle</span>
            </div>
            <button
              type="button"
              className="oracle-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="oracle-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`oracle-msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {isTyping && (
              <div className="oracle-msg cat typing">
                <span>✦ Yıldızlara danışılıyor...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form className="oracle-input-area" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sorunu buraya yaz..."
            />
            <button type="submit" disabled={!input.trim() || isTyping}>
              ✦
            </button>
          </form>
        </div>
      )}

      <div
        className={`cat-mascot ${isGrooming ? "is-grooming" : ""}`}
        onClick={handleToggleChat}
        title="Soru sormak için tıkla"
      >
        {!isOpen && (
          <div className="cat-hint-tag">✦ Ask the Oracle</div>
        )}

        <div className="cat-body-rig">
          <div className="cat-ambient-aura" />

          <img
            src="/lunarcana-cat.png"
            alt="Lunarcana Magical Cat"
            className="cat-mascot-image base-pose"
          />

          <img
            src="/lunarcana-cat-grooming.png"
            alt=""
            aria-hidden="true"
            className="cat-mascot-image groom-pose"
          />

          <span className="cat-eyelid left-eye" />
          <span className="cat-eyelid right-eye" />
          <span className="cat-charm-glint" />
        </div>
      </div>
    </div>
  );
}

export default CatMascot;