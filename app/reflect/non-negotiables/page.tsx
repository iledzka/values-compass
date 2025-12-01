'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';

export default function NonNegotiablesPage() {
  const router = useRouter();
  const { nonNegotiables, setNonNegotiable } = useStore();
  const [need, setNeed] = useState(nonNegotiables.need);
  const [cantLiveWithout, setCantLiveWithout] = useState(nonNegotiables.cantLiveWithout);
  const [matters, setMatters] = useState(nonNegotiables.matters);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNonNegotiable('need', need);
      setNonNegotiable('cantLiveWithout', cantLiveWithout);
      setNonNegotiable('matters', matters);
    }, 500);
    return () => clearTimeout(timer);
  }, [need, cantLiveWithout, matters, setNonNegotiable]);

  const handleContinue = () => {
    router.push('/themes');
  };

  const isValid = 
    (need.length >= 10 || cantLiveWithout.length >= 10 || matters.length >= 10);

  return (
    <PageContainer>
      <Navigation backHref="/reflect/feelings" />
      <ProgressBar current={6} total={10} />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            What are your non-negotiables?
          </h1>
          <p className="text-lg text-gray-600">
            Complete at least one statement
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-lg font-medium text-gray-900 mb-2">
              I need...
            </label>
            <input
              type="text"
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              placeholder="e.g., time to think"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-900 mb-2">
              I can't live without...
            </label>
            <input
              type="text"
              value={cantLiveWithout}
              onChange={(e) => setCantLiveWithout(e.target.value)}
              placeholder="e.g., creative expression"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-900 mb-2">
              It matters to me that...
            </label>
            <input
              type="text"
              value={matters}
              onChange={(e) => setMatters(e.target.value)}
              placeholder="e.g., my work helps others"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all duration-200"
            />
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
