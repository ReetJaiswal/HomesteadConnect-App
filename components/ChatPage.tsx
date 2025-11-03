import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { useAppContext } from '../context/AppContext';
import { mockUsers, mockMessages } from '../utils/mockData';
import { Home, ArrowLeft, Send, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';

export function ChatPage() {
  const { currentUser, matches, messages, addMessage, setCurrentPage } = useAppContext();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const matchedUsers = mockUsers.filter(user => 
    matches.some(match => match.userId === user.id)
  );

  const selectedUser = mockUsers.find(user => user.id === selectedUserId);

  const currentMessages = selectedUserId
    ? [...mockMessages, ...messages].filter(
        msg =>
          (msg.senderId === selectedUserId && msg.receiverId === 'current-user') ||
          (msg.senderId === 'current-user' && msg.receiverId === selectedUserId)
      )
    : [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedUserId) return;

    addMessage({
      senderId: 'current-user',
      receiverId: selectedUserId,
      content: messageInput,
    });

    setMessageInput('');
  };

  return (
    <div className="h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex flex-col">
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
                Messages
              </span>
            </div>
          </div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button variant="ghost" size="icon" onClick={() => setCurrentPage('profile')}>
              <User className="size-5 text-purple-600" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 flex max-w-6xl w-full mx-auto overflow-hidden">
        {/* Sidebar - Match List */}
        <div className="w-80 bg-white border-r flex flex-col">
          <div className="p-4 border-b">
            <h3>Matches</h3>
          </div>
          <ScrollArea className="flex-1">
            {matchedUsers.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <p>No matches yet!</p>
                <Button
                  variant="link"
                  className="text-purple-600 mt-2"
                  onClick={() => setCurrentPage('match-feed')}
                >
                  Start swiping
                </Button>
              </div>
            ) : (
              <div className="p-2">
                {matchedUsers.map(user => {
                  const match = matches.find(m => m.userId === user.id);
                  return (
                    <motion.button
                      key={user.id}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-3 rounded-lg flex items-center gap-3 transition-all ${
                        selectedUserId === user.id 
                          ? 'bg-gradient-to-r from-purple-100 to-pink-100 shadow-md' 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedUserId(user.id)}
                    >
                      <div className="relative">
                        <Avatar className="border-2 border-purple-200">
                          <AvatarImage src={user.photo} alt={user.name} />
                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <motion.div
                          className="absolute -bottom-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-white"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="flex items-center justify-between mb-1">
                          <span>{user.name}</span>
                          {match && (
                            <Badge 
                              variant="secondary" 
                              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none"
                            >
                              {match.compatibilityScore}%
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-500 truncate">💬 Start chatting</p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={selectedUser.photo} alt={selectedUser.name} />
                  <AvatarFallback>{selectedUser.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p>{selectedUser.name}</p>
                  <p className="text-gray-500">{selectedUser.location}</p>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {currentMessages.map((msg, index) => {
                    const isCurrentUser = msg.senderId === 'current-user';
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2 rounded-2xl ${
                            isCurrentUser
                              ? 'bg-purple-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p>{msg.content}</p>
                          <p
                            className={`mt-1 ${
                              isCurrentUser ? 'text-purple-100' : 'text-gray-500'
                            }`}
                          >
                            {new Date(msg.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
                    <Send className="size-5" />
                  </Button>
                </div>
                <p className="text-gray-400 mt-2">
                  🔒 Messages are encrypted (placeholder)
                </p>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <p>Select a match to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}