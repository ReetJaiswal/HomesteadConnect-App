import { UserProfile, Message } from '../context/AppContext';

export const mockUsers: UserProfile[] = [
  {
    id: '1',
    name: 'Whiskers McGee',
    email: 'whiskers@example.com',
    age: 24,
    location: 'Brooklyn, NY',
    photo: 'https://images.unsplash.com/photo-1710997740246-75b30937dd6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bio: '🐱 Adorable orange tabby seeking a clean, quiet roommate. I love napping in sunny spots and keeping things tidy!',
    questionnaire: {
      cleanliness: 9,
      sleepSchedule: 'early-bird',
      diet: 'vegetarian',
      pets: true,
      petType: 'cat',
      noiseTolerance: 4,
      smoking: false,
      drinking: 'rarely',
      guests: 3,
      socialLevel: 5,
    },
  },
  {
    id: '2',
    name: 'Luna Fluffington',
    email: 'luna@example.com',
    age: 26,
    location: 'Brooklyn, NY',
    photo: 'https://images.unsplash.com/photo-1704947807029-c75381b64869?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bio: '✨ Fluffy white Persian cat who loves peace and quiet. Early bird looking for a tidy roommate who respects naptime.',
    questionnaire: {
      cleanliness: 10,
      sleepSchedule: 'early-bird',
      diet: 'vegan',
      pets: true,
      petType: 'cat',
      noiseTolerance: 2,
      smoking: false,
      drinking: 'rarely',
      guests: 2,
      socialLevel: 3,
    },
  },
  {
    id: '3',
    name: 'Shadow the Great',
    email: 'shadow@example.com',
    age: 23,
    location: 'Queens, NY',
    photo: 'https://images.unsplash.com/photo-1657314310600-6a63e9ef1859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bio: '🌙 Mysterious black cat who loves the nightlife. Night owl seeking a social roommate who enjoys having friends over!',
    questionnaire: {
      cleanliness: 6,
      sleepSchedule: 'night-owl',
      diet: 'omnivore',
      pets: true,
      petType: 'cat',
      noiseTolerance: 8,
      smoking: false,
      drinking: 'socially',
      guests: 8,
      socialLevel: 9,
    },
  },
  {
    id: '4',
    name: 'Mittens Purrington',
    email: 'mittens@example.com',
    age: 25,
    location: 'Manhattan, NY',
    photo: 'https://images.unsplash.com/photo-1492370284958-c20b15c692d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bio: '🐾 Sophisticated gray cat seeking a mature, quiet living situation. I value cleanliness and a peaceful environment.',
    questionnaire: {
      cleanliness: 10,
      sleepSchedule: 'early-bird',
      diet: 'vegetarian',
      pets: true,
      petType: 'cat',
      noiseTolerance: 3,
      smoking: false,
      drinking: 'rarely',
      guests: 1,
      socialLevel: 2,
    },
  },
  {
    id: '5',
    name: 'Simba Royale',
    email: 'simba@example.com',
    age: 27,
    location: 'Williamsburg, NY',
    photo: 'https://images.unsplash.com/photo-1568152950566-c1bf43f4ab28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bio: '👑 Regal Siamese seeking a social butterfly roommate. Love hosting cat parties and staying up late!',
    questionnaire: {
      cleanliness: 7,
      sleepSchedule: 'night-owl',
      diet: 'omnivore',
      pets: true,
      petType: 'cat',
      noiseTolerance: 9,
      smoking: false,
      drinking: 'regularly',
      guests: 10,
      socialLevel: 10,
    },
  },
  {
    id: '6',
    name: 'Ginger Snapz',
    email: 'ginger@example.com',
    age: 24,
    location: 'Astoria, NY',
    photo: 'https://images.unsplash.com/photo-1712592001078-35b26255950e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    bio: '🧡 Energetic orange tabby looking for a balanced lifestyle. I like a clean space but also enjoy socializing moderately.',
    questionnaire: {
      cleanliness: 8,
      sleepSchedule: 'early-bird',
      diet: 'vegetarian',
      pets: true,
      petType: 'cat',
      noiseTolerance: 6,
      smoking: false,
      drinking: 'socially',
      guests: 5,
      socialLevel: 7,
    },
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '1',
    receiverId: 'current-user',
    content: 'Hey! I saw we matched. Would love to chat about potential roommate situation!',
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: '2',
    senderId: 'current-user',
    receiverId: '1',
    content: 'Hi Alex! Yeah, our compatibility score looks great. What neighborhood are you looking at?',
    timestamp: new Date(Date.now() - 3000000),
  },
  {
    id: '3',
    senderId: '1',
    receiverId: 'current-user',
    content: 'I\'m looking at places in Brooklyn, maybe Park Slope or Prospect Heights. How about you?',
    timestamp: new Date(Date.now() - 2400000),
  },
];

export const calculateCompatibility = (user1Answers: any, user2Answers: any): number => {
  if (!user1Answers || !user2Answers) return Math.floor(Math.random() * 30) + 50;

  let score = 100;
  
  // Cleanliness (important - weight: 15)
  score -= Math.abs(user1Answers.cleanliness - user2Answers.cleanliness) * 1.5;
  
  // Sleep schedule (important - weight: 15)
  if (user1Answers.sleepSchedule !== user2Answers.sleepSchedule) score -= 15;
  
  // Noise tolerance (important - weight: 10)
  score -= Math.abs(user1Answers.noiseTolerance - user2Answers.noiseTolerance);
  
  // Pets (moderate - weight: 10)
  if (user1Answers.pets !== user2Answers.pets) score -= 10;
  
  // Social level (moderate - weight: 8)
  score -= Math.abs(user1Answers.socialLevel - user2Answers.socialLevel) * 0.8;
  
  // Guests (moderate - weight: 7)
  score -= Math.abs(user1Answers.guests - user2Answers.guests) * 0.7;
  
  return Math.max(50, Math.min(100, Math.round(score)));
};