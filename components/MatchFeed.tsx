import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useAppContext } from '../context/AppContext';
import { mockUsers, calculateCompatibility } from '../utils/mockData';
import { Heart, X, Home, MessageCircle, User, Sparkles, Zap, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';

export function MatchFeed() {
  const { currentUser, addMatch, setCurrentPage, matches } = useAppContext();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMatchNotification, setShowMatchNotification] = useState(false);
  const [matchedUser, setMatchedUser] = useState<any>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentProfile = currentIndex < mockUsers.length ? mockUsers[currentIndex] : null;

  const handleSwipe = (direction: 'left' | 'right') => {
    if (!currentProfile) return;
    
    if (direction === 'right') {
      const score = calculateCompatibility(currentUser?.questionnaire, currentProfile.questionnaire);
      addMatch(currentProfile.id, score);
      
      setMatchedUser(currentProfile);
      setShowMatchNotification(true);
      setShowConfetti(true);
      toast.success(`It's a match! ${score}% compatible with ${currentProfile.name}`, {
        icon: '🎉',
      });
      
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      toast('Passed', {
        icon: '👋',
      });
    }
    
    setCurrentIndex(currentIndex + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Confetti effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
                y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
                opacity: 1,
              }}
              animate={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                opacity: 0,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: 2,
                ease: "easeOut",
              }}
            >
              <div
                className="size-3 rounded-full"
                style={{
                  background: ['#FF69B4', '#9D50BB', '#6E8EFB', '#FFD700', '#FF6B9D'][Math.floor(Math.random() * 5)],
                }}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="bg-white/80 backdrop-blur shadow-sm border-b border-purple-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Home className="size-6 text-purple-600" />
            </motion.div>
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Homestead Connect
            </span>
          </div>
          <div className="flex gap-2">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentPage('chat')}
                className="relative"
              >
                <MessageCircle className="size-5 text-purple-600" />
                {matches.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 size-5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full flex items-center justify-center"
                  >
                    {matches.length}
                  </motion.span>
                )}
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentPage('profile')}
              >
                <User className="size-5 text-purple-600" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Match Feed */}
      <div className="max-w-md mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <h2 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Find Your Roommate
          </h2>
          <p className="text-gray-600">Swipe right to like, left to pass</p>
          
          {/* Stats */}
          <div className="flex gap-3 justify-center mt-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-md border border-pink-200"
            >
              <span className="flex items-center gap-2">
                <Heart className="size-4 text-pink-500" />
                <span>{matches.length} Matches</span>
              </span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-md border border-purple-200"
            >
              <span className="flex items-center gap-2">
                <Zap className="size-4 text-purple-500" />
                <span>{mockUsers.length - currentIndex} Left</span>
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Card Stack */}
        <div className="relative flex items-center justify-center min-h-[650px]">
          {!currentProfile ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="size-16 text-purple-600 mx-auto mb-4" />
              </motion.div>
              <h3 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                No more profiles!
              </h3>
              <p className="text-gray-600 mb-4">Check back later for new matches</p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setCurrentPage('chat')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
                >
                  View Matches
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProfile.id}
                initial={{ scale: 0.9, opacity: 0, rotateY: 90 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                exit={{ scale: 0.9, opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-sm border-4 border-purple-200"
              >
                {/* Profile Image */}
                <div className="relative h-96 bg-gradient-to-br from-purple-200 to-pink-200">
                  <img
                    src={currentProfile.photo}
                    alt={currentProfile.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', currentProfile.photo);
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  {/* Compatibility badge */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="absolute top-4 right-4"
                  >
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 shadow-lg border-2 border-white">
                      <Star className="size-4 mr-1" />
                      {calculateCompatibility(currentUser?.questionnaire, currentProfile.questionnaire)}% Match
                    </Badge>
                  </motion.div>
                  
                  {/* User info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="mb-1 text-white">
                      {currentProfile.name}, {currentProfile.age}
                    </h3>
                    <p className="opacity-90">📍 {currentProfile.location}</p>
                  </div>
                </div>
                
                {/* Profile Details */}
                <div className="p-6 bg-gradient-to-b from-white to-purple-50 max-h-[400px] overflow-y-auto">
                  <p className="text-gray-700 mb-4">{currentProfile.bio}</p>
                  
                  {currentProfile.questionnaire && currentUser?.questionnaire && (
                    <div className="space-y-4">
                      {/* Compatibility Breakdown */}
                      <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-xl border-2 border-purple-200">
                        <h4 className="mb-3 text-purple-900">Compatibility Breakdown</h4>
                        <div className="space-y-2">
                          {/* Cleanliness */}
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700">✨ Cleanliness</span>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-600">{currentProfile.questionnaire.cleanliness}/10</span>
                              {Math.abs(currentUser.questionnaire.cleanliness - currentProfile.questionnaire.cleanliness) <= 2 ? (
                                <Badge className="bg-green-500 text-white">✓</Badge>
                              ) : (
                                <Badge className="bg-orange-500 text-white">~</Badge>
                              )}
                            </div>
                          </div>
                          
                          {/* Sleep Schedule */}
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700">🛏️ Sleep Schedule</span>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-600">
                                {currentProfile.questionnaire.sleepSchedule === 'early-bird' ? '🌅 Early Bird' : '🦉 Night Owl'}
                              </span>
                              {currentUser.questionnaire.sleepSchedule === currentProfile.questionnaire.sleepSchedule ? (
                                <Badge className="bg-green-500 text-white">✓</Badge>
                              ) : (
                                <Badge className="bg-red-500 text-white">✗</Badge>
                              )}
                            </div>
                          </div>

                          {/* Noise Tolerance */}
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700">🔊 Noise Tolerance</span>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-600">{currentProfile.questionnaire.noiseTolerance}/10</span>
                              {Math.abs(currentUser.questionnaire.noiseTolerance - currentProfile.questionnaire.noiseTolerance) <= 2 ? (
                                <Badge className="bg-green-500 text-white">✓</Badge>
                              ) : (
                                <Badge className="bg-orange-500 text-white">~</Badge>
                              )}
                            </div>
                          </div>

                          {/* Social Level */}
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700">🎉 Social Level</span>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-600">{currentProfile.questionnaire.socialLevel}/10</span>
                              {Math.abs(currentUser.questionnaire.socialLevel - currentProfile.questionnaire.socialLevel) <= 2 ? (
                                <Badge className="bg-green-500 text-white">✓</Badge>
                              ) : (
                                <Badge className="bg-orange-500 text-white">~</Badge>
                              )}
                            </div>
                          </div>

                          {/* Guests Frequency */}
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700">👥 Guests Frequency</span>
                            <div className="flex items-center gap-2">
                              <span className="text-purple-600">{currentProfile.questionnaire.guests}/10</span>
                              {Math.abs(currentUser.questionnaire.guests - currentProfile.questionnaire.guests) <= 2 ? (
                                <Badge className="bg-green-500 text-white">✓</Badge>
                              ) : (
                                <Badge className="bg-orange-500 text-white">~</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Lifestyle Badges */}
                      <div>
                        <h4 className="mb-3 text-gray-700">Lifestyle</h4>
                        <div className="flex flex-wrap gap-2">
                          <motion.div whileHover={{ scale: 1.05 }}>
                            <Badge variant="secondary" className="bg-green-100 text-green-700 border border-green-200">
                              {currentProfile.questionnaire.diet === 'vegan' ? '🌱 Vegan' :
                               currentProfile.questionnaire.diet === 'vegetarian' ? '🥗 Vegetarian' : '🍖 Omnivore'}
                            </Badge>
                          </motion.div>
                          
                          {currentProfile.questionnaire.pets ? (
                            <motion.div whileHover={{ scale: 1.05 }}>
                              <Badge variant="secondary" className="bg-pink-100 text-pink-700 border border-pink-200">
                                {currentProfile.questionnaire.petType === 'dog' ? '🐕 Has Dog' :
                                 currentProfile.questionnaire.petType === 'cat' ? '🐈 Has Cat' : '🐾 Has Pet'}
                              </Badge>
                            </motion.div>
                          ) : (
                            <motion.div whileHover={{ scale: 1.05 }}>
                              <Badge variant="secondary" className="bg-gray-100 text-gray-700 border border-gray-200">
                                🚫 No Pets
                              </Badge>
                            </motion.div>
                          )}
                          
                          <motion.div whileHover={{ scale: 1.05 }}>
                            <Badge variant="secondary" className={currentProfile.questionnaire.smoking ? "bg-orange-100 text-orange-700 border border-orange-200" : "bg-blue-100 text-blue-700 border border-blue-200"}>
                              {currentProfile.questionnaire.smoking ? '🚬 Smoker' : '🚭 Non-Smoker'}
                            </Badge>
                          </motion.div>
                          
                          <motion.div whileHover={{ scale: 1.05 }}>
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700 border border-purple-200">
                              🍷 {currentProfile.questionnaire.drinking === 'regularly' ? 'Regular Drinker' :
                                  currentProfile.questionnaire.drinking === 'socially' ? 'Social Drinker' : 'Rarely Drinks'}
                            </Badge>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* If no current user questionnaire, show basic info */}
                  {currentProfile.questionnaire && !currentUser?.questionnaire && (
                    <div className="space-y-2">
                      <p className="text-gray-500">Complete your questionnaire to see compatibility details!</p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="bg-amber-100 text-amber-700 border border-amber-200">
                          {currentProfile.questionnaire.sleepSchedule === 'early-bird' ? '🌅 Early Bird' : '🦉 Night Owl'}
                        </Badge>
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700 border border-purple-200">
                          ✨ Cleanliness: {currentProfile.questionnaire.cleanliness}/10
                        </Badge>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Action Buttons */}
        {currentProfile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-6 mt-8"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="rounded-full size-16 shadow-xl bg-white border-2 border-red-200 hover:bg-red-50 hover:border-red-300"
                onClick={() => handleSwipe('left')}
              >
                <X className="size-7 text-red-500" />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                size="lg"
                className="rounded-full size-20 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 shadow-2xl border-4 border-white"
                onClick={() => handleSwipe('right')}
              >
                <Heart className="size-8 text-white fill-white" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Match Notification */}
      <AnimatePresence>
        {showMatchNotification && matchedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowMatchNotification(false)}
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, rotate: 10 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="bg-white rounded-3xl p-8 max-w-md text-center shadow-2xl border-4 border-purple-200"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                <Sparkles className="size-20 text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text mx-auto mb-4" style={{ fill: 'url(#gradient)' }} />
                <svg width="0" height="0">
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#9333ea" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
              <h2 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                It's a Match!
              </h2>
              <p className="text-gray-600 mb-2">
                You and {matchedUser.name} liked each other!
              </p>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6"
              >
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {calculateCompatibility(currentUser?.questionnaire, matchedUser.questionnaire)}% Compatible
                </span>
              </motion.div>
              <div className="flex gap-3">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-purple-200 hover:bg-purple-50"
                    onClick={() => setShowMatchNotification(false)}
                  >
                    Keep Swiping
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
                    onClick={() => {
                      setShowMatchNotification(false);
                      setCurrentPage('chat');
                    }}
                  >
                    <MessageCircle className="size-4 mr-2" />
                    Send Message
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
