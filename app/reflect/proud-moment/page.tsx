'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';

export default function ProudMomentPage() {
  const router = useRouter();
  const { proudMoment, setProudMoment } = useStore();
  const [text, setText] = useState(proudMoment);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProudMoment(text);
    }, 500);
    return () => clearTimeout(timer);
  }, [text, setProudMoment]);

  const handleContinue = () => {
    router.push('/reflect/quiet-good');
  };

  const isValid = text.length >= 50;

  return (
    <PageContainer>
      <Navigation backHref="/" />
      <ProgressBar current={2} total={10} />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Tell me about a moment you felt proud
          </h1>
          <p className="text-lg text-gray-600">
            It doesn't have to be a big achievement. What moment made you feel good about yourself?
          </p>
        </div>

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="I felt proud when..."
          rows={6}
          showCharCount
          currentLength={text.length}
          minLength={50}
          maxLength={500}
        />

        <div className="flex justify-end">
          <Button
            onClick={handleContinue}
            disabled={!isValid}
            size="lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
