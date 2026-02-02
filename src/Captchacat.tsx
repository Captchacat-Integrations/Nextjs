"use client";

import React, { useEffect, useRef, useState } from "react";

const BASE_URL = "https://challenge.captchacat.com";

interface CaptchacatProps {
  siteKey: string;
  onVerify?: (token: string) => void;
}

declare global {
  interface Window {
    Captchacat?: {
      render: (container?: HTMLElement) => void;
    };
    [key: string]: any;
  }
}

export const Captchacat: React.FC<CaptchacatProps> = ({
  siteKey,
  onVerify,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [callbackName, setCallbackName] = useState<string | null>(null);

  // Sync the callback ref to prevent stale closures
  const onVerifyRef = useRef(onVerify);
  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  // 1. Initialize unique callback name on mount
  useEffect(() => {
    setCallbackName(`captchacat_cb_${Math.random().toString(36).substring(7)}`);
  }, []);

  // 2. Main Logic
  useEffect(() => {
    if (!callbackName || !containerRef.current) return;

    // Bridge: Link the global window name to our React ref
    window[callbackName] = (token: string) => {
      onVerifyRef.current?.(token);
    };

    const scriptUrl = `${BASE_URL}/ray/widget.js`;

    const handleInit = () => {
      if (window.Captchacat?.render && containerRef.current) {
        // Pass the ref so widget.js knows WHICH div to fill
        window.Captchacat.render(containerRef.current);
      }
    };

    // Load script if not present
    let script = document.querySelector(
      `script[src="${scriptUrl}"]`,
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      script.onload = handleInit;
      document.body.appendChild(script);
    } else {
      // Script exists, but might still be loading or already loaded
      if (window.Captchacat) {
        handleInit();
      } else {
        script.addEventListener("load", handleInit);
      }
    }

    return () => {
      // Cleanup
      if (typeof window !== "undefined") {
        delete window[callbackName];
        // Clean up internal iframe to prevent ghosts during Next.js navigation
        if (containerRef.current) {
          containerRef.current.innerHTML = "";
        }
      }
    };
  }, [callbackName, siteKey]); // Re-run if key changes

  return (
    <div
      ref={containerRef}
      className="captcha-widget"
      data-sitekey={siteKey}
      data-token-callback={callbackName || ""}
      style={{ minHeight: "48px" }} // Prevent layout shift
    />
  );
};
