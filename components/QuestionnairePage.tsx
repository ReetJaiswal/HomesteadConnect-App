import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Progress } from './ui/progress';
import { useAppContext } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TOTAL_STEPS = 6;

const stepColors = [
  'from-pink-500 to-rose-500',
  'from-purple-500 to-violet-500',
  'from-blue-500 to-cyan-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-fuchsia-500 to-pink-500',
];

export function QuestionnairePage() {
  const { updateQuestionnaire, setCurrentPage } = useAppContext();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    cleanliness: 5,
    sleepSchedule: 'early-bird',
    diet: 'omnivore',
    pets: false,
    petType: '',
    noiseTolerance: 5,
    smoking: false,
    drinking: 'socially',
    guests: 5,
    socialLevel: 5,
  });

  const updateAnswer = (key: string, value: any) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      updateQuestionnaire(answers);
      setCurrentPage('match-feed');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100" />
      
      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute size-2 bg-purple-400 rounded-full opacity-30"
          animate={{
            x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <div className="w-full max-w-2xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-2"
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <Sparkles className={`size-8 bg-gradient-to-r ${stepColors[step - 1]} bg-clip-text text-transparent`} />
          </motion.div>
          <h1 className={`bg-gradient-to-r ${stepColors[step - 1]} bg-clip-text text-transparent mb-2`}>
            Find Your Perfect Match
          </h1>
          <p className="text-gray-700">Answer a few questions to get started</p>
        </motion.div>

        <div className="mb-6">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          >
            <Progress value={progress} className={`h-3 bg-white/50`} />
          </motion.div>
          <div className="flex justify-between mt-2">
            {[...Array(TOTAL_STEPS)].map((_, i) => (
              <motion.div
                key={i}
                className={`flex items-center justify-center size-8 rounded-full border-2 transition-all ${
                  i + 1 === step
                    ? `bg-gradient-to-r ${stepColors[i]} border-transparent text-white scale-110`
                    : i + 1 < step
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
                whileHover={{ scale: 1.2 }}
              >
                {i + 1 < step ? '✓' : i + 1}
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-2 bg-white/90 backdrop-blur shadow-2xl" style={{
              borderImage: `linear-gradient(135deg, var(--tw-gradient-stops)) 1`,
              borderImageSlice: 1,
            }}>
              <CardHeader>
                <CardTitle className={`bg-gradient-to-r ${stepColors[step - 1]} bg-clip-text text-transparent`}>
                  {step === 1 && "✨ Cleanliness"}
                  {step === 2 && "🌙 Sleep Schedule & Diet"}
                  {step === 3 && "🐾 Pets"}
                  {step === 4 && "🎵 Noise & Social Preferences"}
                  {step === 5 && "🍷 Lifestyle Habits"}
                  {step === 6 && "🎉 Social & Guests"}
                </CardTitle>
                <CardDescription>
                  {step === 1 && "How important is cleanliness to you?"}
                  {step === 2 && "Tell us about your daily routine"}
                  {step === 3 && "Do you have or want pets?"}
                  {step === 4 && "What's your comfort zone?"}
                  {step === 5 && "A few more questions about your lifestyle"}
                  {step === 6 && "How social are you?"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {step === 1 && (
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label>Cleanliness Level</Label>
                        <motion.div
                          key={answers.cleanliness}
                          initial={{ scale: 1.5 }}
                          animate={{ scale: 1 }}
                          className={`px-4 py-2 rounded-full bg-gradient-to-r ${stepColors[0]} text-white shadow-lg`}
                        >
                          {answers.cleanliness}/10
                        </motion.div>
                      </div>
                      <Slider
                        value={[answers.cleanliness]}
                        onValueChange={(v) => updateAnswer('cleanliness', v[0])}
                        min={1}
                        max={10}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between">
                        {[...Array(10)].map((_, i) => (
                          <motion.span
                            key={i}
                            className={`transition-all ${
                              i < answers.cleanliness ? 'opacity-100 scale-125' : 'opacity-30'
                            }`}
                            whileHover={{ scale: 1.5 }}
                          >
                            {i < 3 ? '😅' : i < 7 ? '✨' : '🌟'}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label>Sleep Schedule</Label>
                      <RadioGroup value={answers.sleepSchedule} onValueChange={(v) => updateAnswer('sleepSchedule', v)}>
                        {[
                          { value: 'early-bird', label: '🌅 Early Bird', desc: 'Sleep before 11 PM', color: 'from-amber-400 to-orange-400' },
                          { value: 'night-owl', label: '🦉 Night Owl', desc: 'Sleep after midnight', color: 'from-indigo-400 to-purple-400' },
                          { value: 'flexible', label: '🔄 Flexible', desc: 'It varies', color: 'from-cyan-400 to-blue-400' },
                        ].map((option) => (
                          <motion.div
                            key={option.value}
                            whileHover={{ scale: 1.02, x: 5 }}
                            className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                              answers.sleepSchedule === option.value
                                ? `bg-gradient-to-r ${option.color} border-transparent text-white shadow-lg`
                                : 'bg-white border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => updateAnswer('sleepSchedule', option.value)}
                          >
                            <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                            <div className="flex-1">
                              <Label htmlFor={option.value} className="cursor-pointer">
                                {option.label}
                              </Label>
                              <p className={`${answers.sleepSchedule === option.value ? 'text-white/80' : 'text-gray-500'}`}>
                                {option.desc}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-3">
                      <Label>Diet Preference</Label>
                      <RadioGroup value={answers.diet} onValueChange={(v) => updateAnswer('diet', v)}>
                        {[
                          { value: 'vegan', label: '🌱 Vegan', color: 'from-green-400 to-emerald-400' },
                          { value: 'vegetarian', label: '🥗 Vegetarian', color: 'from-lime-400 to-green-400' },
                          { value: 'omnivore', label: '🍖 Omnivore', color: 'from-orange-400 to-red-400' },
                        ].map((option) => (
                          <motion.div
                            key={option.value}
                            whileHover={{ scale: 1.02, x: 5 }}
                            className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                              answers.diet === option.value
                                ? `bg-gradient-to-r ${option.color} border-transparent text-white shadow-lg`
                                : 'bg-white border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => updateAnswer('diet', option.value)}
                          >
                            <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                            <Label htmlFor={option.value} className="cursor-pointer flex-1">
                              {option.label}
                            </Label>
                          </motion.div>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`flex items-center justify-between p-6 rounded-lg border-2 transition-all ${
                        answers.pets
                          ? 'bg-gradient-to-r from-pink-400 to-purple-400 border-transparent text-white shadow-lg'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <Label htmlFor="pets" className="cursor-pointer">
                        Do you have or want pets? 🐾
                      </Label>
                      <Switch
                        id="pets"
                        checked={answers.pets}
                        onCheckedChange={(v) => updateAnswer('pets', v)}
                      />
                    </motion.div>
                    <AnimatePresence>
                      {answers.pets && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-3"
                        >
                          <Label>What kind of pet?</Label>
                          <RadioGroup value={answers.petType} onValueChange={(v) => updateAnswer('petType', v)}>
                            {[
                              { value: 'dog', label: '🐕 Dog', color: 'from-amber-400 to-yellow-400' },
                              { value: 'cat', label: '🐈 Cat', color: 'from-purple-400 to-pink-400' },
                              { value: 'other', label: '🐠 Other', color: 'from-cyan-400 to-blue-400' },
                            ].map((option) => (
                              <motion.div
                                key={option.value}
                                whileHover={{ scale: 1.02, x: 5 }}
                                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                                  answers.petType === option.value
                                    ? `bg-gradient-to-r ${option.color} border-transparent text-white shadow-lg`
                                    : 'bg-white border-gray-200 hover:border-gray-300'
                                }`}
                                onClick={() => updateAnswer('petType', option.value)}
                              >
                                <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                                <Label htmlFor={option.value} className="cursor-pointer flex-1">
                                  {option.label}
                                </Label>
                              </motion.div>
                            ))}
                          </RadioGroup>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label>Noise Tolerance</Label>
                        <motion.div
                          key={answers.noiseTolerance}
                          initial={{ scale: 1.5 }}
                          animate={{ scale: 1 }}
                          className={`px-4 py-2 rounded-full bg-gradient-to-r ${stepColors[3]} text-white shadow-lg`}
                        >
                          {answers.noiseTolerance}/10
                        </motion.div>
                      </div>
                      <Slider
                        value={[answers.noiseTolerance]}
                        onValueChange={(v) => updateAnswer('noiseTolerance', v[0])}
                        min={1}
                        max={10}
                        step={1}
                      />
                      <div className="flex justify-between">
                        <span>🤫 Quiet</span>
                        <span>🎉 Lively</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label>Social Level</Label>
                        <motion.div
                          key={answers.socialLevel}
                          initial={{ scale: 1.5 }}
                          animate={{ scale: 1 }}
                          className={`px-4 py-2 rounded-full bg-gradient-to-r ${stepColors[3]} text-white shadow-lg`}
                        >
                          {answers.socialLevel}/10
                        </motion.div>
                      </div>
                      <Slider
                        value={[answers.socialLevel]}
                        onValueChange={(v) => updateAnswer('socialLevel', v[0])}
                        min={1}
                        max={10}
                        step={1}
                      />
                      <div className="flex justify-between">
                        <span>🏠 Homebody</span>
                        <span>🎊 Social Butterfly</span>
                      </div>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-6">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`flex items-center justify-between p-6 rounded-lg border-2 transition-all ${
                        answers.smoking
                          ? 'bg-gradient-to-r from-gray-400 to-slate-400 border-transparent text-white shadow-lg'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <Label htmlFor="smoking" className="cursor-pointer">
                        Do you smoke? 🚬
                      </Label>
                      <Switch
                        id="smoking"
                        checked={answers.smoking}
                        onCheckedChange={(v) => updateAnswer('smoking', v)}
                      />
                    </motion.div>

                    <div className="space-y-3">
                      <Label>Drinking Habits</Label>
                      <RadioGroup value={answers.drinking} onValueChange={(v) => updateAnswer('drinking', v)}>
                        {[
                          { value: 'never', label: 'Never', color: 'from-blue-400 to-cyan-400' },
                          { value: 'rarely', label: 'Rarely', color: 'from-green-400 to-emerald-400' },
                          { value: 'socially', label: 'Socially', color: 'from-amber-400 to-orange-400' },
                          { value: 'regularly', label: 'Regularly', color: 'from-red-400 to-pink-400' },
                        ].map((option) => (
                          <motion.div
                            key={option.value}
                            whileHover={{ scale: 1.02, x: 5 }}
                            className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                              answers.drinking === option.value
                                ? `bg-gradient-to-r ${option.color} border-transparent text-white shadow-lg`
                                : 'bg-white border-gray-200 hover:border-gray-300'
                            }`}
                            onClick={() => updateAnswer('drinking', option.value)}
                          >
                            <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                            <Label htmlFor={option.value} className="cursor-pointer flex-1">
                              {option.label}
                            </Label>
                          </motion.div>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {step === 6 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label>Guest Frequency (per month)</Label>
                        <motion.div
                          key={answers.guests}
                          initial={{ scale: 1.5 }}
                          animate={{ scale: 1 }}
                          className={`px-4 py-2 rounded-full bg-gradient-to-r ${stepColors[5]} text-white shadow-lg`}
                        >
                          {answers.guests} times
                        </motion.div>
                      </div>
                      <Slider
                        value={[answers.guests]}
                        onValueChange={(v) => updateAnswer('guests', v[0])}
                        min={0}
                        max={10}
                        step={1}
                      />
                      <div className="flex justify-between">
                        <span>Rarely</span>
                        <span>Often</span>
                      </div>
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg text-center"
                    >
                      <Star className="size-12 text-purple-600 mx-auto mb-2" />
                      <p className="text-gray-700">
                        Almost done! Click Complete to find your matches 🎉
                      </p>
                    </motion.div>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="outline"
                      onClick={handleBack}
                      disabled={step === 1}
                      className="border-2"
                    >
                      <ChevronLeft className="size-4 mr-1" />
                      Back
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      onClick={handleNext}
                      className={`bg-gradient-to-r ${stepColors[step - 1]} hover:opacity-90 text-white shadow-lg`}
                    >
                      {step === TOTAL_STEPS ? (
                        <>
                          Complete <Sparkles className="size-4 ml-1" />
                        </>
                      ) : (
                        <>
                          Next <ChevronRight className="size-4 ml-1" />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
