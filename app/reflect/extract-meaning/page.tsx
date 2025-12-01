'use client';

import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import { EXTRACTED_MEANINGS } from '@/types';

export default function ExtractMeaningPage() {
  const router = useRouter();
  const { proudMoment, quietGood, extractedMeanings, toggleMeaning } = useStore();

  const handleContinue = () => {
    router.push('/reflect/feelings');
  };

  const isValid = extractedMeanings.length >= 2;

  return (
    <PageContainer maxWidth="lg">
      <Navigation backHref="/reflect/quiet-good" />
      <ProgressBar current={4} total={10} />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            What mattered in these moments?
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Select at least 2 themes that resonate
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-3">Proud moment</h3>
            <p className="text-gray-700 text-sm leading-relaxed max-h-40 overflow-y-auto">
              {proudMoment}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-3">Quiet good moment</h3>
            <p className="text-gray-700 text-sm leading-relaxed max-h-40 overflow-y-auto">
              {quietGood}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {EXTRACTED_MEANINGS.map((meaning) => (
            <Chip
              key={meaning}
              label={meaning}
              selected={extractedMeanings.includes(meaning)}
              onClick={() => toggleMeaning(meaning)}
            />
          ))}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            {extractedMeanings.length} selected
          </p>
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
