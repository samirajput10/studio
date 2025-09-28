"use client";

import { useState, useEffect, useRef } from 'react';
import BrowserControls from '@/components/BrowserControls';

const DEFAULT_URL = "https://live.incableinternet.com/";

export default function Home() {
  const [url, setUrl] = useState(DEFAULT_URL);
  const [history, setHistory] = useState([DEFAULT_URL]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleMouseMove = () => {
    setControlsVisible(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setControlsVisible(false);
    }, 3000); // Hide after 3 seconds of inactivity
  };

  useEffect(() => {
    handleMouseMove(); // Show controls on initial load
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setUrl(history[historyIndex]);
  }, [history, historyIndex]);

  const navigateTo = (newUrl: string) => {
    let fullUrl = newUrl;
    if (!/^https?:\/\//i.test(newUrl)) {
      fullUrl = 'https://' + newUrl;
    }
    
    const newHistory = history.slice(0, historyIndex + 1);
    if (newHistory[newHistory.length -1] !== fullUrl) {
      newHistory.push(fullUrl);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  const goBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
    }
  };

  const refresh = () => {
    if (iframeRef.current) {
      // Setting the src to itself reloads the iframe
      iframeRef.current.src = url;
    }
  };
  
  const goHome = () => {
    navigateTo(DEFAULT_URL);
  }

  return (
    <main 
      className="relative w-screen h-screen bg-background overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setControlsVisible(false)}
    >
      <BrowserControls
        url={url}
        onNavigate={navigateTo}
        onBack={goBack}
        onForward={goForward}
        onRefresh={refresh}
        onHome={goHome}
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        isVisible={controlsVisible}
      />
      <iframe
        ref={iframeRef}
        src={url}
        key={url}
        className="w-full h-full border-none"
        title="StreamView"
        sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture; web-share"
      />
    </main>
  );
}
