import React, { useState } from 'react';
import { UserProfile, CareerPath } from './types';
import Auth from './components/Auth';
import Profile from './components/Profile';
import Landing from './components/Landing';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import CareerExplorer from './components/CareerExplorer';
import SkillsAssessment from './components/SkillsAssessment';
import LearningPath from './components/LearningPath';

type AppState = 'landing' | 'auth' | 'onboarding' | 'dashboard' | 'profile' | 'career-explorer' | 'skills-assessment' | 'learning-path';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<CareerPath | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleGetStarted = () => {
    setCurrentState('auth');
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setCurrentState('onboarding');
  };

  const handleViewProfile = () => {
    setCurrentState('profile');
  };

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentState('dashboard');
  };

  const handleExploreCareer = (career: CareerPath) => {
    setSelectedCareer(career);
    setCurrentState('career-explorer');
  };

  const handleBackToDashboard = () => {
    setCurrentState('dashboard');
    setSelectedCareer(null);
  };

  const handleBackFromProfile = () => {
    setCurrentState('dashboard');
  };

  const handleTakeAssessment = () => {
    setCurrentState('skills-assessment');
  };

  const handleViewLearningPath = () => {
    setCurrentState('learning-path');
  };

  const handleAssessmentComplete = (results: any) => {
    // Handle assessment results
    console.log('Assessment results:', results);
  };

  switch (currentState) {
    case 'landing':
      return <Landing onGetStarted={handleGetStarted} />;
    
    case 'auth':
      return <Auth onAuthSuccess={handleAuthSuccess} />;
    
    case 'onboarding':
      return <Onboarding onComplete={handleOnboardingComplete} />;
    
    case 'dashboard':
      return userProfile ? (
        <Dashboard
          profile={userProfile}
          onExploreCareer={handleExploreCareer}
          onTakeAssessment={handleTakeAssessment}
          onViewLearningPath={handleViewLearningPath}
          onViewProfile={handleViewProfile}
        />
      ) : null;
    
    case 'profile':
      return userProfile ? (
        <Profile
          profile={userProfile}
          onBack={handleBackFromProfile}
          onUpdateProfile={setUserProfile}
        />
      ) : null;
    
    case 'career-explorer':
      return selectedCareer ? (
        <CareerExplorer
          career={selectedCareer}
          onBack={handleBackToDashboard}
          onStartLearning={handleViewLearningPath}
          profile={userProfile}
        />
      ) : null;
    
    case 'skills-assessment':
      return (
        <SkillsAssessment
          onBack={handleBackToDashboard}
          onComplete={handleAssessmentComplete}
        />
      );
    
    case 'learning-path':
      return <LearningPath onBack={handleBackToDashboard} profile={userProfile} />;
    
    default:
      return <Landing onGetStarted={handleGetStarted} />;
  }
}

export default App;