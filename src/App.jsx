import React, { useState, useEffect, createContext, useContext } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ref, push, set } from 'firebase/database';
import './App.css'

import Navbar from './pages/Navbar';
import Auth from './pages/Auth';
import Landing from './pages/Landing';
import BuilderForm from './pages/BuilderForm';
import PreviewArea from './pages/PreviewArea';

// --- THEME CONTEXT ---
export const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

// --- MAIN APP COMPONENT ---
const AppContent = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // View Management: landing, auth, builder, preview
  const [view, setView] = useState('landing'); 
  
  // Resume Data State
  const [resumeData, setResumeData] = useState({
    personal: {
      name: '', fatherName: '', email: '', phone: '', address: '', 
      title: '', languages: '', training: '', references: ''
    },
    education: [{ degree: '', school: '', year: '' }],
    skills: ['', '']
  });
  const [selectedTemplate, setSelectedTemplate] = useState('classic');

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setView('landing');
  };

  const handleSaveToDatabase = async () => {
    if (!user) {
      alert("Please log in to save your resume.");
      setView('auth');
      return;
    }

    try {
      const resumeRef = ref(db, 'users/' + user.uid + '/resumes');
      const newResumeRef = push(resumeRef);
      await set(newResumeRef, {
        data: resumeData,
        template: selectedTemplate,
        createdAt: Date.now()
      });
      alert("Resume saved successfully!");
    } catch (error) {
      console.error("Error saving resume:", error);
      alert("Failed to save resume.");
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors">
      <Navbar onLogout={handleLogout} user={user} />
      
      <main className="flex-grow">
        {view === 'landing' && (
          <Landing onCreate={() => setView(user ? 'builder' : 'auth')} />
        )}

        {view === 'auth' && (
          <Auth onLoginSuccess={() => setView('builder')} />
        )}

        {view === 'builder' && (
          <div className="pt-8">
            <BuilderForm 
              data={resumeData} 
              onChange={setResumeData} 
              onNext={() => setView('preview')} 
            />
          </div>
        )}

        {view === 'preview' && (
          <PreviewArea 
            resumeData={resumeData}
            selectedTemplate={selectedTemplate}
            setTemplate={setSelectedTemplate}
            onBack={() => setView('builder')}
            onSave={handleSaveToDatabase}
          />
        )}
      </main>
      
      <footer className="bg-white dark:bg-gray-800 py-6 text-center border-t dark:border-gray-700 mt-10">
        <p className="text-sm">&copy; 2023 ProResume Builder</p>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;