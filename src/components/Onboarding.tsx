import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, User, GraduationCap, Heart, Briefcase, Brain, MapPin } from 'lucide-react';
import { UserProfile, Skill, WorkPreferences, PersonalityTraits } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    skills: [],
    interests: [],
    careerGoals: []
  });

  const steps = [
    { title: 'Personal Info', icon: User },
    { title: 'Education', icon: GraduationCap },
    { title: 'Interests', icon: Heart },
    { title: 'Skills', icon: Brain },
    { title: 'Work Preferences', icon: Briefcase },
    { title: 'Location', icon: MapPin }
  ];

  const interests = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 'Design',
    'Data Science', 'Artificial Intelligence', 'Entrepreneurship', 'Research',
    'Social Impact', 'Environment', 'Media', 'Sports', 'Arts', 'Travel'
  ];

  const skillCategories = {
    'Technical': ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'Machine Learning', 'Cloud Computing'],
    'Design': ['UI/UX Design', 'Graphic Design', 'Figma', 'Adobe Creative Suite', 'Prototyping'],
    'Business': ['Project Management', 'Business Analysis', 'Marketing', 'Sales', 'Strategy'],
    'Soft Skills': ['Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Time Management']
  };

  const validateCurrentStep = (): boolean => {
    switch (currentStep) {
      case 0: // Personal Info
        return !!(profile.name?.trim() && profile.email?.trim() && profile.age && profile.age > 0);
      case 1: // Education
        return !!(profile.education?.trim());
      case 2: // Interests
        return !!(profile.interests && profile.interests.length >= 3);
      case 3: // Skills
        return !!(profile.skills && profile.skills.length >= 1);
      case 4: // Work Preferences
        return !!(profile.workPreferences?.workEnvironment &&
          profile.workPreferences?.companySize &&
          profile.workPreferences?.salaryExpectation);
      case 5: // Location
        return !!(profile.location?.trim());
      default:
        return false;
    }
  };

  const getValidationMessage = (): string => {
    switch (currentStep) {
      case 0:
        if (!profile.name?.trim()) return 'Please enter your full name';
        if (!profile.email?.trim()) return 'Please enter your email address';
        if (!profile.age || profile.age <= 0) return 'Please enter a valid age';
        return '';
      case 1:
        return 'Please select your education level';
      case 2:
        const interestCount = profile.interests?.length || 0;
        return `Please select at least 3 interests (${interestCount}/3 selected)`;
      case 3:
        return 'Please select at least 1 skill';
      case 4:
        if (!profile.workPreferences?.workEnvironment) return 'Please select work environment preference';
        if (!profile.workPreferences?.companySize) return 'Please select company size preference';
        if (!profile.workPreferences?.salaryExpectation) return 'Please select salary expectation';
        return '';
      case 5:
        return 'Please select your preferred location';
      default:
        return '';
    }
  };

  const handleNext = () => {
    if (!validateCurrentStep()) {
      return; // Don't proceed if validation fails
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      const completeProfile: UserProfile = {
        id: Date.now().toString(),
        name: profile.name || '',
        email: profile.email || '',
        age: profile.age || 20,
        education: profile.education || '',
        location: profile.location || '',
        interests: profile.interests || [],
        skills: profile.skills || [],
        careerGoals: profile.careerGoals || [],
        workPreferences: profile.workPreferences || {
          workEnvironment: 'Flexible',
          companySize: 'Any',
          workLifeBalance: 7,
          salaryExpectation: '5-10 LPA',
          willingToRelocate: false
        },
        personalityTraits: profile.personalityTraits || {
          creativity: 5,
          leadership: 5,
          analyticalThinking: 5,
          communication: 5,
          teamwork: 5,
          problemSolving: 5
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };
      onComplete(completeProfile);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const toggleInterest = (interest: string) => {
    const currentInterests = profile.interests || [];
    const updated = currentInterests.includes(interest)
      ? currentInterests.filter(i => i !== interest)
      : [...currentInterests, interest];
    updateProfile({ interests: updated });
  };

  const toggleSkill = (skillName: string, category: string) => {
    const currentSkills = profile.skills || [];
    const existingSkill = currentSkills.find(s => s.name === skillName);

    if (existingSkill) {
      const updated = currentSkills.filter(s => s.name !== skillName);
      updateProfile({ skills: updated });
    } else {
      const newSkill: Skill = {
        name: skillName,
        level: 'Intermediate',
        category: category
      };
      updateProfile({ skills: [...currentSkills, newSkill] });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell us about yourself</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.name?.trim() ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  placeholder="Enter your full name"
                  value={profile.name || ''}
                  onChange={(e) => updateProfile({ name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.email?.trim() ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  placeholder="Enter your email"
                  value={profile.email || ''}
                  onChange={(e) => updateProfile({ email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.age || profile.age <= 0 ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  placeholder="Enter your age"
                  value={profile.age || ''}
                  onChange={(e) => updateProfile({ age: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Education Background</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Education Level <span className="text-red-500">*</span>
              </label>
              <select
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.education?.trim() ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                value={profile.education || ''}
                onChange={(e) => updateProfile({ education: e.target.value })}
              >
                <option value="">Select your education level</option>
                <option value="12th Grade">12th Grade</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What interests you?</h2>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Select all areas that interest you <span className="text-red-500">*</span>
              </p>
              <div className={`text-sm font-medium px-3 py-1 rounded-full ${(profile.interests?.length || 0) >= 3
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
                }`}>
                {profile.interests?.length || 0}/3 minimum
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${profile.interests?.includes(interest)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Skills</h2>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Select skills you have experience with <span className="text-red-500">*</span>
              </p>
              <div className={`text-sm font-medium px-3 py-1 rounded-full ${(profile.skills?.length || 0) >= 1
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
                }`}>
                {profile.skills?.length || 0} selected
              </div>
            </div>
            {Object.entries(skillCategories).map(([category, skills]) => (
              <div key={category} className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{category}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {skills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill, category)}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm ${profile.skills?.some(s => s.name === skill)
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                        }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Work Preferences</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Work Environment <span className="text-red-500">*</span>
                </label>
                <select
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.workPreferences?.workEnvironment ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  value={profile.workPreferences?.workEnvironment || ''}
                  onChange={(e) => updateProfile({
                    workPreferences: {
                      ...profile.workPreferences,
                      workEnvironment: e.target.value as any,
                      workLifeBalance: profile.workPreferences?.workLifeBalance || 7,
                      willingToRelocate: profile.workPreferences?.willingToRelocate || false
                    } as WorkPreferences
                  })}
                >
                  <option value="">Select work environment</option>
                  <option value="Remote">Remote</option>
                  <option value="Office">Office</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Size Preference <span className="text-red-500">*</span>
                </label>
                <select
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.workPreferences?.companySize ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  value={profile.workPreferences?.companySize || ''}
                  onChange={(e) => updateProfile({
                    workPreferences: {
                      ...profile.workPreferences,
                      companySize: e.target.value as any,
                      workLifeBalance: profile.workPreferences?.workLifeBalance || 7,
                      willingToRelocate: profile.workPreferences?.willingToRelocate || false
                    } as WorkPreferences
                  })}
                >
                  <option value="">Select company size</option>
                  <option value="Startup">Startup (1-50 employees)</option>
                  <option value="Medium">Medium (51-500 employees)</option>
                  <option value="Large">Large (500+ employees)</option>
                  <option value="Any">Any size</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Salary Range <span className="text-red-500">*</span>
                </label>
                <select
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.workPreferences?.salaryExpectation ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  value={profile.workPreferences?.salaryExpectation || ''}
                  onChange={(e) => updateProfile({
                    workPreferences: {
                      ...profile.workPreferences,
                      salaryExpectation: e.target.value,
                      workLifeBalance: profile.workPreferences?.workLifeBalance || 7,
                      willingToRelocate: profile.workPreferences?.willingToRelocate || false
                    } as WorkPreferences
                  })}
                >
                  <option value="">Select salary range</option>
                  <option value="3-5 LPA">₹3-5 LPA</option>
                  <option value="5-10 LPA">₹5-10 LPA</option>
                  <option value="10-15 LPA">₹10-15 LPA</option>
                  <option value="15+ LPA">₹15+ LPA</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Location Preferences</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Location <span className="text-red-500">*</span>
              </label>
              <select
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${!profile.location?.trim() ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                value={profile.location || ''}
                onChange={(e) => updateProfile({ location: e.target.value })}
              >
                <option value="">Select your preferred location</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Remote">Remote Work</option>
              </select>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="relocate"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                checked={profile.workPreferences?.willingToRelocate || false}
                onChange={(e) => updateProfile({
                  workPreferences: {
                    ...profile.workPreferences,
                    willingToRelocate: e.target.checked,
                    workEnvironment: profile.workPreferences?.workEnvironment || 'Flexible',
                    companySize: profile.workPreferences?.companySize || 'Any',
                    workLifeBalance: profile.workPreferences?.workLifeBalance || 7,
                    salaryExpectation: profile.workPreferences?.salaryExpectation || '5-10 LPA'
                  } as WorkPreferences
                })}
              />
              <label htmlFor="relocate" className="text-sm text-gray-700">
                I'm willing to relocate for the right opportunity
              </label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${index <= currentStep
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                    }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 ${index < currentStep ? 'bg-gradient-to-r from-blue-600 to-teal-600' : 'bg-gray-200'
                      }`} />
                  )}
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <span className="text-sm text-gray-600">
              Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${currentStep === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <div className="flex flex-col items-end">
            <button
              onClick={handleNext}
              disabled={!validateCurrentStep()}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${validateCurrentStep()
                  ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
            >
              <span>{currentStep === steps.length - 1 ? 'Complete' : 'Next'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
            {!validateCurrentStep() && (
              <p className="text-red-500 text-sm mt-2">
                {getValidationMessage()}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}