"use client";

import { FormEvent, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type BrowserControlsProps = {
  url: string;
  onNavigate: (url: string) => void;
  onBack: () => void;
  onForward: () => void;
  onRefresh: () => void;
  onHome: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
  isVisible: boolean;
};

export default function BrowserControls({
  url,
  onNavigate,
  onBack,
  onForward,
  onRefresh,
  onHome,
  canGoBack,
  canGoForward,
  isVisible,
}: BrowserControlsProps) {
  const [inputValue, setInputValue] = useState(url);

  useEffect(() => {
    setInputValue(url);
  }, [url]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onNavigate(inputValue);
  };

  return (
    <div
      className={cn(
        'absolute top-0 left-0 right-0 z-10 p-2 md:p-4 bg-background/80 backdrop-blur-sm transition-opacity duration-300',
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
      aria-hidden={!isVisible}
    >
      <div className="flex items-center gap-2 max-w-4xl mx-auto">
        <Button variant="ghost" size="icon" onClick={onBack} disabled={!canGoBack} aria-label="Go back">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onForward} disabled={!canGoForward} aria-label="Go forward">
          <ArrowRight className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onRefresh} aria-label="Refresh page">
          <RefreshCw className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onHome} aria-label="Go home">
          <Home className="h-5 w-5" />
        </Button>
        <form onSubmit={handleSubmit} className="flex-grow">
          <Input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={(e) => e.target.select()}
            className="w-full bg-card text-card-foreground selection:bg-primary selection:text-primary-foreground focus:ring-accent"
            placeholder="Enter a URL"
            aria-label="URL Input"
          />
        </form>
      </div>
    </div>
  );
}
