
import React, { useState, useEffect } from 'react';
import { AppState, User, Stream, Note } from './types';
import { DB } from './db';
import Login from './components/Login';
import OTPVerification from './components/OTPVerification';
import ProfileSetup from './components/ProfileSetup';
import StreamSetup from './components/StreamSetup';
import Marketplace from './components/Marketplace';
import ChatAssistant from './components/ChatAssistant';
import UploadNote from './components/UploadNote';
import Profile from './components/Profile';
import Navigation from './components/Navigation';
import Payment from './components/Payment';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('LOGIN');
  const [user, setUser] = useState<User | null>(null);
  const [mobile, setMobile] = useState('');
  const [pendingProfile, setPendingProfile] = useState<{nickname: string, img: string, cls: string} | null>(null);
  const [selectedNoteForPurchase, setSelectedNoteForPurchase] = useState<Note | null>(null);

  // Initialize DB and Check Session
  useEffect(() => {
    DB.init();
    const existingUser = DB.getCurrentUser();
    if (existingUser) {
      setUser(existingUser);
      setAppState('MARKETPLACE');
    }
  }, []);

  const handleLoginSubmit = (m: string) => {
    setMobile(m);
    setAppState('OTP');
  };

  const handleOTPSuccess = () => {
    setAppState('PROFILE_SETUP');
  };

  const handleProfileComplete = (nickname: string, img: string, cls: string) => {
    if (cls === '11th' || cls === '12th') {
      setPendingProfile({ nickname, img, cls });
      setAppState('STREAM_SETUP');
    } else {
      const newUser: User = {
        mobile,
        nickname,
        profileImage: img,
        selectedClass: cls,
        isCreator: false
      };
      DB.saveUser(newUser);
      setUser(newUser);
      setAppState('MARKETPLACE');
    }
  };

  const handleStreamSelect = (stream: Stream) => {
    if (pendingProfile) {
      const newUser: User = {
        mobile,
        nickname: pendingProfile.nickname,
        profileImage: pendingProfile.img,
        selectedClass: pendingProfile.cls,
        isCreator: false,
        stream
      };
      DB.saveUser(newUser);
      setUser(newUser);
      setAppState('MARKETPLACE');
      setPendingProfile(null);
    }
  };

  const handleLogout = () => {
    DB.logout();
    setUser(null);
    setAppState('LOGIN');
  };

  const initiatePurchase = (note: Note) => {
    setSelectedNoteForPurchase(note);
    setAppState('PAYMENT');
  };

  const finalizePurchase = () => {
    if (selectedNoteForPurchase && user) {
      DB.buyNote(user.mobile, selectedNoteForPurchase.id);
      setSelectedNoteForPurchase(null);
      setAppState('MARKETPLACE');
    }
  };

  const renderScreen = () => {
    switch (appState) {
      case 'LOGIN':
        return <Login onLogin={handleLoginSubmit} />;
      case 'OTP':
        return <OTPVerification onVerify={handleOTPSuccess} onBack={() => setAppState('LOGIN')} />;
      case 'PROFILE_SETUP':
        return <ProfileSetup onComplete={handleProfileComplete} />;
      case 'STREAM_SETUP':
        return <StreamSetup onSelect={handleStreamSelect} />;
      case 'MARKETPLACE':
        return <Marketplace user={user!} onUnlock={initiatePurchase} />;
      case 'PAYMENT':
        return (
          <Payment 
            note={selectedNoteForPurchase!} 
            onSuccess={finalizePurchase} 
            onCancel={() => setAppState('MARKETPLACE')}
            onHelp={() => setAppState('CHAT')}
          />
        );
      case 'CHAT':
        return <ChatAssistant user={user!} />;
      case 'UPLOAD':
        return <UploadNote user={user!} onComplete={() => setAppState('MARKETPLACE')} />;
      case 'PROFILE':
        return <Profile user={user!} onUpdate={(u) => { DB.saveUser(u); setUser(u); }} onLogout={handleLogout} />;
      default:
        return <Login onLogin={handleLoginSubmit} />;
    }
  };

  return (
    <div className="h-screen flex flex-col max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      <main className="flex-1 relative overflow-hidden bg-white">
        {renderScreen()}
      </main>
      
      {['MARKETPLACE', 'CHAT', 'UPLOAD', 'PROFILE'].includes(appState) && (
        <Navigation current={appState} setAppState={setAppState} />
      )}
    </div>
  );
};

export default App;
