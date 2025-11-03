import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  location: string;
  photo: string;
  bio?: string;
  questionnaire?: QuestionnaireAnswers;
}

export interface QuestionnaireAnswers {
  cleanliness: number;
  sleepSchedule: string;
  diet: string;
  pets: boolean;
  petType?: string;
  noiseTolerance: number;
  smoking: boolean;
  drinking: string;
  guests: number;
  socialLevel: number;
}

export interface Match {
  userId: string;
  compatibilityScore: number;
  isMatched: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
}

interface AppContextType {
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  matches: Match[];
  addMatch: (userId: string, score: number) => void;
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  updateQuestionnaire: (answers: QuestionnaireAnswers) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentPage, setCurrentPage] = useState('login');

  const addMatch = (userId: string, score: number) => {
    setMatches(prev => [...prev, { userId, compatibilityScore: score, isMatched: true }]);
  };

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const updateQuestionnaire = (answers: QuestionnaireAnswers) => {
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        questionnaire: answers,
      });
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        matches,
        addMatch,
        messages,
        addMessage,
        updateQuestionnaire,
        currentPage,
        setCurrentPage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
