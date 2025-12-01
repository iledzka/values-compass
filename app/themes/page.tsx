'use client';

import { useRouter } from 'next/navigation';
import { PageContainer } from '@/components/layout/PageContainer';
import { Navigation } from '@/components/layout/Navigation';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/lib/store';
import { THEMES } from '@/types';

export default function ThemesPage() {
  const router = useRouter();
  const { selectedThemes, toggleTheme } = useStore();

  const handleContinue = () => {
    router.push('/deepen');
  };

  const isValid = selectedThemes.length >= 4 && selectedThemes.length <= 6;

  return (
    <PageContainer maxWidth="lg">
      <Navigation backHref="/reflect/non-negotiables" />
      <ProgressBar current={7} total={10} />
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Which themes resonate with you?
          </h1>
          <p className="text-lg text-gray-600">
            Choose 4–6 that feel important right now
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {THEMES.map((theme) => (
            <Card
              key={theme.key}
              selected={selectedThemes.includes(theme.key)}
              onClick={() => toggleTheme(theme.key)}
              className="cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">
                {theme.label}
              </h3>
              <p className="text-sm text-gray-600">
                {theme.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-600">
            {selectedThemes.length} of 4–6 selected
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
