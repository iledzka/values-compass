'use client';

import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Chip } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import { WORK_FEELINGS, LIFE_FEELINGS } from '@/types';

export default function FeelingsPage() {
  const router = useRouter();
  const { workFeelings, lifeFeelings, toggleWorkFeeling, toggleLifeFeeling } = useStore();

  const handleContinue = () => {
    router.push('/reflect/non-negotiables');
  };

  const isValid = workFeelings.length >= 1 && lifeFeelings.length >= 1;

  return (
    <PageContainer>
      <Navigation backHref="/reflect/extract-meaning" />
      <ProgressBar current={5} total={10} />
      
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            How do you want to feel?
          </h1>
          <p className="text-lg text-gray-600">
            Select 1-3 feelings for each area
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              When work feels good, I feel...
            </h2>
            <div className="flex flex-wrap gap-3">
              {WORK_FEELINGS.map((feeling) => (
                <Chip
                  key={feeling}
                  label={feeling}
                  selected={workFeelings.includes(feeling)}
                  onClick={() => toggleWorkFeeling(feeling)}
                  disabled={!workFeelings.includes(feeling) && workFeelings.length >= 3}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {workFeelings.length} of 3 selected
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              When life feels good, I feel...
            </h2>
            <div className="flex flex-wrap gap-3">
              {LIFE_FEELINGS.map((feeling) => (
                <Chip
                  key={feeling}
                  label={feeling}
                  selected={lifeFeelings.includes(feeling)}
                  onClick={() => toggleLifeFeeling(feeling)}
                  disabled={!lifeFeelings.includes(feeling) && lifeFeelings.length >= 3}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {lifeFeelings.length} of 3 selected
            </p>
          </div>
        </div>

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
