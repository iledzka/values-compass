'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { PageContainer } from '@/components/layout/PageContainer';
import { useStore } from '@/lib/store';

export default function SynthesisPage() {
  const router = useRouter();
  const store = useStore();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const synthesize = async () => {
      try {
        const response = await fetch('/api/synthesize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            proudMoment: store.proudMoment,
            quietGood: store.quietGood,
            extractedMeanings: store.extractedMeanings,
            workFeelings: store.workFeelings,
            lifeFeelings: store.lifeFeelings,
            nonNegotiables: store.nonNegotiables,
            selectedThemes: store.selectedThemes,
            themeResponses: store.themeResponses,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to synthesize values');
        }

        const data = await response.json();
        store.setSynthesizedValues(data.values);
        router.push('/compass');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      }
    };

    synthesize();
  }, []);

  if (error) {
    return (
      <PageContainer>
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Something went wrong
          </h1>
          <p className="text-lg text-gray-600">{error}</p>
          <button
            onClick={() => router.push('/deepen')}
            className="px-6 py-3 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-full font-medium"
          >
            Go Back
          </button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-4 border-orange-400 border-t-transparent rounded-full"
        />
        <h1 className="text-3xl font-bold text-gray-900">
          Crafting your Values Compass...
        </h1>
        <p className="text-lg text-gray-600">
          Reflecting on your words
        </p>
      </div>
    </PageContainer>
  );
}
