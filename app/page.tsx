'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useStore } from '@/lib/store';

export default function HomePage() {
  const router = useRouter();
  const { proudMoment, reset } = useStore();
  const hasStarted = proudMoment.length > 0;

  const handleStart = () => {
    router.push('/reflect/proud-moment');
  };

  const handleContinue = () => {
    router.push('/reflect/proud-moment');
  };

  const handleStartOver = () => {
    if (confirm('Are you sure you want to start over? This will clear all your progress.')) {
      reset();
      router.push('/reflect/proud-moment');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Discover Your Values Compass
          </h1>
          <p className="text-xl text-gray-600">
            A guided reflection to understand what matters most
          </p>
        </div>

        <Card className="mb-6">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Before you begin</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span>This is a reflection tool, not therapy or medical advice</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span>Your responses stay private and are stored only in your browser</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span>Take your time - you can go back and edit at any step</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span>The process takes about 15-20 minutes</span>
              </li>
            </ul>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          {hasStarted ? (
            <>
              <Button onClick={handleContinue} size="lg" className="w-full">
                Continue Where You Left Off
              </Button>
              <Button onClick={handleStartOver} variant="secondary" size="lg" className="w-full">
                Start Over
              </Button>
            </>
          ) : (
            <Button onClick={handleStart} size="lg" className="w-full">
              Begin Your Journey
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
