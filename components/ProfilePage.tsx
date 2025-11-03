import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useAppContext } from '../context/AppContext';
import { Home, ArrowLeft, Edit, LogOut, Moon, Sun, Trophy, Heart, Zap } from 'lucide-react';
import { Switch } from './ui/switch';
import { motion } from 'motion/react';

export function ProfilePage() {
  const { currentUser, setCurrentUser, setCurrentPage, matches } = useAppContext();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editAge, setEditAge] = useState(currentUser?.age || 25);
  const [editLocation, setEditLocation] = useState(currentUser?.location || '');

  const handleSaveProfile = () => {
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        name: editName,
        age: editAge,
        location: editLocation,
      });
    }
    setIsEditing(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
  };

  if (!currentUser) return null;

  const answers = currentUser.questionnaire;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur shadow-sm border-b border-purple-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" onClick={() => setCurrentPage('match-feed')}>
                <ArrowLeft className="size-5 text-purple-600" />
              </Button>
            </motion.div>
            <div className="flex items-center gap-2">
              <Home className="size-6 text-purple-600" />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Profile
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="mb-6 border-2 border-purple-200 bg-white/80 backdrop-blur shadow-xl overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400" />
            <CardContent className="pt-0">
              <div className="flex flex-col items-center text-center -mt-16 mb-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Avatar className="size-32 mb-4 border-4 border-white shadow-xl">
                    <AvatarImage src={currentUser.photo} alt={currentUser.name} />
                    <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      {currentUser.name[0]}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
                <h2 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">
                  {currentUser.name}, {currentUser.age}
                </h2>
                <p className="text-gray-600 mb-2">📍 {currentUser.location}</p>
                <p className="text-gray-500">{currentUser.email}</p>
              </div>

              <div className="flex gap-3">
                <Dialog open={isEditing} onOpenChange={setIsEditing}>
                  <DialogTrigger asChild>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                      <Button variant="outline" className="w-full border-2 border-purple-200 hover:bg-purple-50">
                        <Edit className="size-4 mr-2" />
                        Edit Profile
                      </Button>
                    </motion.div>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Edit Profile
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="border-purple-200"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input
                          id="age"
                          type="number"
                          value={editAge}
                          onChange={(e) => setEditAge(parseInt(e.target.value))}
                          className="border-purple-200"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={editLocation}
                          onChange={(e) => setEditLocation(e.target.value)}
                          className="border-purple-200"
                        />
                      </div>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          onClick={handleSaveProfile} 
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        >
                          Save Changes
                        </Button>
                      </motion.div>
                    </div>
                  </DialogContent>
                </Dialog>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="destructive" onClick={handleLogout} className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600">
                    <LogOut className="size-4 mr-2" />
                    Logout
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-6 border-2 border-purple-200 bg-white/80 backdrop-blur shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="size-5 text-purple-600" />
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Your Stats
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl text-center shadow-md border border-purple-300"
                >
                  <Heart className="size-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-purple-700">{matches.length}</p>
                  <p className="text-gray-600">Matches</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-4 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl text-center shadow-md border border-pink-300"
                >
                  <Zap className="size-8 text-pink-600 mx-auto mb-2" />
                  <p className="text-pink-700">{answers ? '100' : '0'}%</p>
                  <p className="text-gray-600">Complete</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl text-center shadow-md border border-blue-300"
                >
                  <Trophy className="size-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-blue-700">
                    {matches.length > 0 
                      ? Math.max(...matches.map(m => m.compatibilityScore))
                      : 0}%
                  </p>
                  <p className="text-gray-600">Top Match</p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Preferences Summary */}
        {answers && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="mb-6 border-2 border-purple-200 bg-white/80 backdrop-blur shadow-xl">
              <CardHeader>
                <CardTitle className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Your Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>✨</span>
                    Cleanliness
                  </span>
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none">
                    {answers.cleanliness}/10
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>{answers.sleepSchedule === 'early-bird' ? '🌅' : '🦉'}</span>
                    Sleep Schedule
                  </span>
                  <Badge className="bg-gradient-to-r from-amber-400 to-orange-400 text-white border-none">
                    {answers.sleepSchedule === 'early-bird' ? 'Early Bird' : 'Night Owl'}
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>{answers.diet === 'vegan' ? '🌱' : answers.diet === 'vegetarian' ? '🥗' : '🍖'}</span>
                    Diet
                  </span>
                  <Badge className="bg-gradient-to-r from-green-400 to-emerald-400 text-white border-none">
                    {answers.diet === 'vegan' ? 'Vegan' : 
                     answers.diet === 'vegetarian' ? 'Vegetarian' : 'Omnivore'}
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🐾</span>
                    Pets
                  </span>
                  <Badge className={`border-none ${
                    answers.pets 
                      ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white' 
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {answers.pets ? `Yes - ${answers.petType}` : 'No'}
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🎵</span>
                    Noise Tolerance
                  </span>
                  <Badge className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white border-none">
                    {answers.noiseTolerance}/10
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🚬</span>
                    Smoking
                  </span>
                  <Badge className={`border-none ${
                    answers.smoking 
                      ? 'bg-gradient-to-r from-gray-400 to-slate-400 text-white' 
                      : 'bg-green-200 text-green-700'
                  }`}>
                    {answers.smoking ? 'Yes' : 'No'}
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🍷</span>
                    Drinking
                  </span>
                  <Badge className="bg-gradient-to-r from-red-400 to-pink-400 text-white border-none">
                    {answers.drinking}
                  </Badge>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 5, backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                  className="flex justify-between items-center p-3 rounded-lg transition-all"
                >
                  <span className="text-gray-700 flex items-center gap-2">
                    <span>🎉</span>
                    Social Level
                  </span>
                  <Badge className="bg-gradient-to-r from-fuchsia-400 to-pink-400 text-white border-none">
                    {answers.socialLevel}/10
                  </Badge>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pt-4">
                  <Button 
                    variant="outline" 
                    className="w-full border-2 border-purple-200 hover:bg-purple-50"
                    onClick={() => setCurrentPage('questionnaire')}
                  >
                    Retake Questionnaire
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-2 border-purple-200 bg-white/80 backdrop-blur shadow-xl">
            <CardHeader>
              <CardTitle className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                whileHover={{ backgroundColor: 'rgba(243, 232, 255, 0.3)' }}
                className="flex items-center justify-between p-3 rounded-lg transition-all"
              >
                <div className="flex items-center gap-2">
                  {isDarkMode ? <Moon className="size-5 text-purple-600" /> : <Sun className="size-5 text-amber-500" />}
                  <Label>Dark Mode (Coming Soon)</Label>
                </div>
                <Switch
                  checked={isDarkMode}
                  onCheckedChange={setIsDarkMode}
                  disabled
                />
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
