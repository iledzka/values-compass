'use client';

import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { ValueCard } from '@/components/compass/ValueCard';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import { Download, Copy, Mail, RotateCcw } from 'lucide-react';

export default function CompassPage() {
  const router = useRouter();
  const { synthesizedValues, reset } = useStore();

  const handleCopyToClipboard = () => {
    const text = synthesizedValues
      .map(
        (v) =>
          `${v.label}\n\n${v.statement}\n\nGuiding Question: ${v.guidingQuestion}\n\nRed Flag: ${v.redFlag}\n\n---\n\n`
      )
      .join('');
    
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const handleStartOver = () => {
    if (confirm('Are you sure you want to start over? This will clear all your progress.')) {
      reset();
      router.push('/');
    }
  };

  if (synthesizedValues.length === 0) {
    router.push('/');
    return null;
  }

  return (
    <PageContainer maxWidth="lg">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Your Values Compass
          </h1>
          <p className="text-lg text-gray-600">
            These values reflect what you've shared
          </p>
        </div>

        <div className="space-y-6">
          {synthesizedValues.map((value, index) => (
            <ValueCard key={value.key} value={value} index={index} />
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center pt-8 pb-12">
          <Button
            onClick={handleCopyToClipboard}
            variant="secondary"
            className="flex items-center gap-2"
          >
            <Copy className="w-4 h-4" />
            Copy to Clipboard
          </Button>
          
          <Button
            onClick={handleStartOver}
            variant="ghost"
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Start Over
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
