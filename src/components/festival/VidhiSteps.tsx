import type { VidhiStep } from '@/types/festival';

interface VidhiStepsProps {
  steps: VidhiStep[];
  language?: 'hi' | 'en';
}

export function VidhiSteps({ steps, language = 'en' }: VidhiStepsProps) {
  return (
    <div className="space-y-4">
      {steps.map((step) => (
        <div key={step.step} className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm font-bold shrink-0">
            {step.step}
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-sm">
              {language === 'hi' ? step.title : step.titleEn}
            </h4>
            <p className="text-gray-600 text-sm mt-1 leading-relaxed">
              {language === 'hi' ? step.description : step.descriptionEn}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
