import { AppProvider, useAppContext } from './context/AppContext';
import { LoginPage } from './components/LoginPage';
import { QuestionnairePage } from './components/QuestionnairePage';
import { MatchFeed } from './components/MatchFeed';
import { ChatPage } from './components/ChatPage';
import { ProfilePage } from './components/ProfilePage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { currentPage } = useAppContext();

  return (
    <>
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'questionnaire' && <QuestionnairePage />}
      {currentPage === 'match-feed' && <MatchFeed />}
      {currentPage === 'chat' && <ChatPage />}
      {currentPage === 'profile' && <ProfilePage />}
      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
