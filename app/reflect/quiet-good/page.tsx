'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';

export default function QuietGoodPage() {
  const router = useRouter();
  const { quietGood, setQuietGood } = useStore();
  const [text, setText] = useState(quietGood);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuietGood(text);
    }, 500);
    return () => clearTimeout(timer);
  }, [text, setQuietGood]);

  const handleContinue = () => {
    router.push('/reflect/extract-meaning');
  };

  const isValid = text.length >= 50;

  return (
    <PageContainer>
      <Navigation backHref="/reflect/proud-moment" />
      <ProgressBar current={3} total={10} />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Tell me about a quiet, good moment
          </h1>
          <p className="text-lg text-gray-600">
            A time when you felt content, peaceful, or simply right
          </p>
        </div>

        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="I felt content when..."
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
