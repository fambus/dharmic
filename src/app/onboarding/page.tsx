'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StepIndicator } from '@/components/onboarding/StepIndicator';
import { SearchInput } from '@/components/ui/SearchInput';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { RELIGIONS, CITIES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const COMMUNITIES = [
  { id: 'maheshwari', name: 'Maheshwari', nameHi: 'माहेश्वरी' },
  { id: 'agarwal', name: 'Agarwal', nameHi: 'अग्रवाल' },
  { id: 'brahmin', name: 'Brahmin', nameHi: 'ब्राह्मण' },
  { id: 'rajput', name: 'Rajput', nameHi: 'राजपूत' },
  { id: 'marwari', name: 'Marwari', nameHi: 'मारवाड़ी' },
  { id: 'gujarati', name: 'Gujarati', nameHi: 'गुजराती' },
  { id: 'bengali', name: 'Bengali', nameHi: 'बंगाली' },
  { id: 'south-indian', name: 'South Indian', nameHi: 'दक्षिण भारतीय' },
  { id: 'punjabi', name: 'Punjabi', nameHi: 'पंजाबी' },
  { id: 'maratha', name: 'Maratha', nameHi: 'मराठा' },
  { id: 'other', name: 'Other', nameHi: 'अन्य' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { updatePreferences } = useUserPreferences();
  const [step, setStep] = useState(0);
  const [religion, setReligion] = useState('hindu');
  const [community, setCommunity] = useState('maheshwari');
  const [city, setCity] = useState('Jaipur');
  const [cityState, setCityState] = useState('Rajasthan');
  const [citySearch, setCitySearch] = useState('');
  const [notifications, setNotifications] = useState({
    dailyPanchang: true,
    festivalReminder: true,
    vratReminder: true,
    morningMantra: false,
    eveningAarti: false,
  });

  const filteredCities = CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(citySearch.toLowerCase()) ||
      c.state.toLowerCase().includes(citySearch.toLowerCase())
  );

  const handleComplete = () => {
    updatePreferences({
      isOnboarded: true,
      religion,
      community,
      city,
      state: cityState,
      language: 'en',
      notifications,
    });
    router.push('/');
  };

  return (
    <div className="min-h-dvh flex flex-col px-6 py-8">
      {/* Welcome / Step 0 */}
      {step === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="text-6xl mb-6">🙏</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dharmik</h1>
          <p className="text-orange-600 font-medium mb-2 font-hindi">
            आपका व्यक्तिगत धार्मिक साथी
          </p>
          <p className="text-gray-500 text-sm mb-8 max-w-xs">
            Your personalized religious companion. Know what matters today and
            how to observe it.
          </p>
          <Button size="lg" onClick={() => setStep(1)} className="w-full max-w-xs">
            Get Started <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}

      {/* Steps 1-4 */}
      {step > 0 && (
        <>
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setStep(step - 1)}
              className="w-10 h-10 rounded-full bg-white border border-orange-100 flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <StepIndicator currentStep={step - 1} totalSteps={5} />
            <div className="w-10" />
          </div>

          {/* Step 1: Religion */}
          {step === 1 && (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Select your religion
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                This helps us personalize your experience
              </p>
              <div className="grid grid-cols-2 gap-3">
                {RELIGIONS.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setReligion(r.id)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all',
                      religion === r.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 bg-white'
                    )}
                  >
                    <span className="text-3xl">{r.emoji}</span>
                    <span className="font-medium text-gray-800">{r.name}</span>
                    <span className="text-xs text-gray-500 font-hindi">
                      {r.nameHi}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-8">
                <Button
                  size="lg"
                  onClick={() => setStep(2)}
                  className="w-full"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Community */}
          {step === 2 && (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Select your community
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                We&apos;ll show you community-specific festivals and rituals
              </p>
              <div className="grid grid-cols-2 gap-2">
                {COMMUNITIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCommunity(c.id)}
                    className={cn(
                      'flex flex-col items-center gap-1 p-4 rounded-xl border-2 transition-all',
                      community === c.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 bg-white'
                    )}
                  >
                    <span className="font-medium text-sm text-gray-800">
                      {c.name}
                    </span>
                    <span className="text-xs text-gray-400 font-hindi">
                      {c.nameHi}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-8">
                <Button
                  size="lg"
                  onClick={() => setStep(3)}
                  className="w-full"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: City */}
          {step === 3 && (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Select your city
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                For accurate sunrise/sunset and festival timings
              </p>
              <SearchInput
                value={citySearch}
                onChange={setCitySearch}
                placeholder="Search city..."
                className="mb-4"
              />
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {filteredCities.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => {
                      setCity(c.name);
                      setCityState(c.state);
                    }}
                    className={cn(
                      'flex items-center gap-3 w-full p-3 rounded-xl border-2 transition-all text-left',
                      city === c.name
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 bg-white'
                    )}
                  >
                    <MapPin className="w-4 h-4 text-orange-400 shrink-0" />
                    <div>
                      <p className="font-medium text-sm text-gray-800">
                        {c.name}
                      </p>
                      <p className="text-xs text-gray-400">{c.state}</p>
                    </div>
                    {city === c.name && (
                      <Check className="w-4 h-4 text-orange-500 ml-auto" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <Button
                  size="lg"
                  onClick={() => setStep(4)}
                  className="w-full"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Notifications */}
          {step === 4 && (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Notifications
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Choose what reminders you&apos;d like to receive
              </p>
              <div className="space-y-3">
                {[
                  { key: 'dailyPanchang' as const, label: 'Daily Panchang', labelHi: 'दैनिक पंचांग', desc: 'Tithi, nakshatra & auspicious timings' },
                  { key: 'festivalReminder' as const, label: 'Festival Reminders', labelHi: 'त्योहार अनुस्मारक', desc: '1 day before each festival' },
                  { key: 'vratReminder' as const, label: 'Vrat Reminders', labelHi: 'व्रत अनुस्मारक', desc: 'Ekadashi, Pradosh & other vrats' },
                  { key: 'morningMantra' as const, label: 'Morning Mantra', labelHi: 'प्रातः मंत्र', desc: 'Daily morning shlok at 6 AM' },
                  { key: 'eveningAarti' as const, label: 'Evening Aarti', labelHi: 'संध्या आरती', desc: 'Daily aarti reminder at 7 PM' },
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={cn(
                      'flex items-center gap-3 w-full p-4 rounded-xl border-2 transition-all text-left',
                      notifications[item.key]
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 bg-white'
                    )}
                  >
                    <div className={cn(
                      'w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0',
                      notifications[item.key] ? 'border-orange-500 bg-orange-500' : 'border-gray-300'
                    )}>
                      {notifications[item.key] && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {item.label} <span className="text-xs text-gray-400 font-hindi">{item.labelHi}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-8">
                <Button
                  size="lg"
                  onClick={() => setStep(5)}
                  className="w-full"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 5: Done */}
          {step === 5 && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                You&apos;re all set!
              </h2>
              <p className="text-gray-500 text-sm mb-2">
                {religion.charAt(0).toUpperCase() + religion.slice(1)} &middot;{' '}
                {community.charAt(0).toUpperCase() + community.slice(1)} &middot;{' '}
                {city}
              </p>
              <p className="text-sm text-gray-400 mb-8 max-w-xs">
                Your personalized dashboard is ready. Discover today&apos;s
                festivals, aartis, and rituals.
              </p>
              <Button size="lg" onClick={handleComplete} className="w-full max-w-xs">
                Start Exploring 🙏
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
