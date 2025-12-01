'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import { THEMES } from '@/types';

export default function DeepenPage() {
  const router = useRouter();
  const { selectedThemes, themeResponses, setThemeResponse } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentThemeKey = selectedThemes[currentIndex];
  const currentTheme = THEMES.find(t => t.key === currentThemeKey);
  const [text, setText] = useState(themeResponses[currentThemeKey] || '');

  useEffect(() => {
    setText(themeResponses[currentThemeKey] || '');
  }, [currentThemeKey, themeResponses]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text.length > 0) {
        setThemeResponse(currentThemeKey, text);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [text, currentThemeKey, setThemeResponse]);

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      router.push('/themes');
    }
  };

  const handleContinue = () => {
    if (currentIndex < selectedThemes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.push('/synthesis');
    }
  };

  const isValid = text.length >= 30;

  if (!currentTheme) {
    return null;
  }

  return (
    <PageContainer>
      <Navigation onBack={handleBack} />
      <ProgressBar 
        current={8} 
        total={10} 
        label={`Theme ${currentIndex + 1} of ${selectedThemes.length}`}
      />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            {currentTheme.label}
          </h1>
          <p className="text-lg text-gray-600">
            Why is this important to you? What does it give you?
          </p>
        </div>

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="This matters to me because..."
          rows={6}
          showCharCount
          currentLength={text.length}
          minLength={30}
        />

        <div className="flex justify-end">
          <Button
            onClick={handleContinue}
            disabled={!isValid}
            size="lg"
          >
            {currentIndex < selectedThemes.length - 1 ? 'Next Theme' : 'Create My Compass'}
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
