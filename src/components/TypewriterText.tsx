// src/components/TypewriterText.tsx
"use client";

import { useState, useEffect } from "react";

const words = ["Vishal Goswami", "Risk Strategist", "Quant Analyst"];

export default function TypewriterText() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
   
    let timer: ReturnType<typeof setTimeout>;
    
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      // Speed settings
      setTypingSpeed(isDeleting ? 75 : 150);

      // Agar word pura type ho gaya hai
      if (!isDeleting && text === fullText) {
        // 2 second wait karo fir delete karna shuru karo
        timer = setTimeout(() => setIsDeleting(true), 2500);
      } 
      // Agar word pura delete ho gaya hai
      else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="mt-12 pt-10 overflow-hidden select-none w-full flex justify-center">
      <h1 
        className="text-[8vw] md:text-[10vw] leading-none font-bold whitespace-nowrap tracking-tighter"
        style={{
          color: "transparent",
          WebkitTextStroke: "1px rgba(245, 243, 239, 0.2)",
          backgroundImage: "linear-gradient(180deg, rgba(245,243,239,0.2) 0%, rgba(245,243,239,0.01) 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        {text}
        {/* Blinking Cursor */}
        <span className="animate-pulse text-foreground/30 ml-2">|</span>
      </h1>
    </div>
  );
}