import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { HubPage } from './pages/HubPage';
import { CoursePage } from './pages/CoursePage';
import { AuthModal } from './components/layout/AuthModal';

export const App: React.FC = () => {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <StudyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HubPage onOpenAuth={() => setAuthOpen(true)} />} />
          <Route path="/course/:courseId" element={<CoursePage onOpenAuth={() => setAuthOpen(true)} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      </BrowserRouter>
    </StudyProvider>
  );
};
