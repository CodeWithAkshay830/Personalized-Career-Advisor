import React, { useState } from 'react';
import { UserProfile, Skill } from '../types';
import { 
  ArrowLeft, 
  User, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase,
  Edit3,
  Save,
  X,
  Plus,
  Trash2,
  Award,
  Target,
  Calendar,
  Settings
} from 'lucide-react';

interface ProfileProps {
  profile: UserProfile;
  onBack: () => void;
  onUpdateProfile: (profile: UserProfile) => void;
}

export default function Profile({ profile, onBack, onUpdateProfile }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Beginner' as const, category: 'Technical' });
  const [newInterest, setNewInterest] = useState('');

  const handleSave = () => {
    onUpdateProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const addSkill = () => {
    if (newSkill.name.trim()) {
      setEditedProfile(prev => ({
        ...prev,
        skills: [...prev.skills, { ...newSkill, name: newSkill.name.trim() }]
      }));
      setNewSkill({ name: '', level: 'Beginner', category: 'Technical' });
    }
  };

  const removeSkill = (index: number) => {
    setEditedProfile(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addInterest = () => {
    if (newInterest.trim() && !editedProfile.interests.includes(newInterest.trim())) {
      setEditedProfile(prev => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()]
      }));
      setNewInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setEditedProfile(prev => ({
      ...prev,
      interests: prev.interests.filter(i => i !== interest)
    }));
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-orange-100 text-orange-700';
      case 'Expert': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-blue-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            
            <div className="flex items-center space-x-4">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.name}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="text-3xl font-bold bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
                  )}
                  <div className="flex items-center space-x-4 mt-2 text-blue-200">
                    <div className="flex items-center space-x-1">
                      <Mail className="w-4 h-4" />
                      {isEditing ? (
                        <input
                          type="email"
                          value={editedProfile.email}
                          onChange={(e) => setEditedProfile(prev => ({ ...prev, email: e.target.value }))}
                          className="bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      ) : (
                        <span>{profile.email}</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      {isEditing ? (
                        <select
                          value={editedProfile.location}
                          onChange={(e) => setEditedProfile(prev => ({ ...prev, location: e.target.value }))}
                          className="bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 [&>option]:bg-gray-800 [&>option]:text-white"
                        >
                          <option value="Bangalore" className="bg-gray-800 text-white">Bangalore</option>
                          <option value="Mumbai" className="bg-gray-800 text-white">Mumbai</option>
                          <option value="Delhi" className="bg-gray-800 text-white">Delhi</option>
                          <option value="Hyderabad" className="bg-gray-800 text-white">Hyderabad</option>
                          <option value="Pune" className="bg-gray-800 text-white">Pune</option>
                          <option value="Chennai" className="bg-gray-800 text-white">Chennai</option>
                        </select>
                      ) : (
                        <span>{profile.location}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-400">95%</div>
                  <div className="text-sm text-blue-200">Profile Complete</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <GraduationCap className="w-5 h-5 text-blue-400" />
                    <span className="text-sm text-blue-200">Education</span>
                  </div>
                  {isEditing ? (
                    <select
                      value={editedProfile.education}
                      onChange={(e) => setEditedProfile(prev => ({ ...prev, education: e.target.value }))}
                      className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 [&>option]:bg-gray-800 [&>option]:text-white"
                    >
                      <option value="12th Grade" className="bg-gray-800 text-white">12th Grade</option>
                      <option value="Undergraduate" className="bg-gray-800 text-white">Undergraduate</option>
                      <option value="Graduate" className="bg-gray-800 text-white">Graduate</option>
                      <option value="Postgraduate" className="bg-gray-800 text-white">Postgraduate</option>
                    </select>
                  ) : (
                    <div className="font-semibold text-white">{profile.education}</div>
                  )}
                </div>
                
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="w-5 h-5 text-purple-400" />
                    <span className="text-sm text-blue-200">Skills</span>
                  </div>
                  <div className="font-semibold text-white">{profile.skills.length} skills</div>
                </div>
                
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-blue-200">Interests</span>
                  </div>
                  <div className="font-semibold text-white">{profile.interests.length} areas</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Skills Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Skills</h2>
              {isEditing && (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Skill name"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-white/10 border border-white/20 rounded px-3 py-1 text-white text-sm placeholder-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <select
                    value={newSkill.level}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, level: e.target.value as any }))}
                    className="bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 [&>option]:bg-gray-800 [&>option]:text-white"
                  >
                    <option value="Beginner" className="bg-gray-800 text-white">Beginner</option>
                    <option value="Intermediate" className="bg-gray-800 text-white">Intermediate</option>
                    <option value="Advanced" className="bg-gray-800 text-white">Advanced</option>
                    <option value="Expert" className="bg-gray-800 text-white">Expert</option>
                  </select>
                  <button
                    onClick={addSkill}
                    className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {(isEditing ? editedProfile.skills : profile.skills).map((skill, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                  <div>
                    <div className="font-medium text-white">{skill.name}</div>
                    <div className="text-sm text-blue-200">{skill.category}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getSkillLevelColor(skill.level)}`}>
                      {skill.level}
                    </span>
                    {isEditing && (
                      <button
                        onClick={() => removeSkill(index)}
                        className="p-1 text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Interests</h2>
              {isEditing && (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Add interest"
                    value={newInterest}
                    onChange={(e) => setNewInterest(e.target.value)}
                    className="bg-white/10 border border-white/20 rounded px-3 py-1 text-white text-sm placeholder-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button
                    onClick={addInterest}
                    className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2">
              {(isEditing ? editedProfile.interests : profile.interests).map((interest, index) => (
                <div key={index} className="flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-full px-3 py-1">
                  <span className="text-white text-sm">{interest}</span>
                  {isEditing && (
                    <button
                      onClick={() => removeInterest(interest)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Work Preferences */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mt-8 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-6">Work Preferences</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">Work Environment</label>
              {isEditing ? (
                <select
                  value={editedProfile.workPreferences?.workEnvironment || 'Flexible'}
                  onChange={(e) => setEditedProfile(prev => ({
                    ...prev,
                    workPreferences: { ...prev.workPreferences!, workEnvironment: e.target.value as any }
                  }))}
                  className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 [&>option]:bg-gray-800 [&>option]:text-white"
                >
                  <option value="Remote" className="bg-gray-800 text-white">Remote</option>
                  <option value="Office" className="bg-gray-800 text-white">Office</option>
                  <option value="Hybrid" className="bg-gray-800 text-white">Hybrid</option>
                  <option value="Flexible" className="bg-gray-800 text-white">Flexible</option>
                </select>
              ) : (
                <div className="font-medium text-white">{profile.workPreferences?.workEnvironment || 'Not specified'}</div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">Company Size</label>
              {isEditing ? (
                <select
                  value={editedProfile.workPreferences?.companySize || 'Any'}
                  onChange={(e) => setEditedProfile(prev => ({
                    ...prev,
                    workPreferences: { ...prev.workPreferences!, companySize: e.target.value as any }
                  }))}
                  className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 [&>option]:bg-gray-800 [&>option]:text-white"
                >
                  <option value="Startup" className="bg-gray-800 text-white">Startup</option>
                  <option value="Medium" className="bg-gray-800 text-white">Medium</option>
                  <option value="Large" className="bg-gray-800 text-white">Large</option>
                  <option value="Any" className="bg-gray-800 text-white">Any</option>
                </select>
              ) : (
                <div className="font-medium text-white">{profile.workPreferences?.companySize || 'Not specified'}</div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">Salary Expectation</label>
              {isEditing ? (
                <select
                  value={editedProfile.workPreferences?.salaryExpectation || '5-10 LPA'}
                  onChange={(e) => setEditedProfile(prev => ({
                    ...prev,
                    workPreferences: { ...prev.workPreferences!, salaryExpectation: e.target.value }
                  }))}
                  className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 [&>option]:bg-gray-800 [&>option]:text-white"
                >
                  <option value="3-5 LPA" className="bg-gray-800 text-white">₹3-5 LPA</option>
                  <option value="5-10 LPA" className="bg-gray-800 text-white">₹5-10 LPA</option>
                  <option value="10-15 LPA" className="bg-gray-800 text-white">₹10-15 LPA</option>
                  <option value="15+ LPA" className="bg-gray-800 text-white">₹15+ LPA</option>
                </select>
              ) : (
                <div className="font-medium text-white">{profile.workPreferences?.salaryExpectation || 'Not specified'}</div>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-blue-200 mb-2">Willing to Relocate</label>
              {isEditing ? (
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={editedProfile.workPreferences?.willingToRelocate || false}
                    onChange={(e) => setEditedProfile(prev => ({
                      ...prev,
                      workPreferences: { ...prev.workPreferences!, willingToRelocate: e.target.checked }
                    }))}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-white">Yes</span>
                </label>
              ) : (
                <div className="font-medium text-white">
                  {profile.workPreferences?.willingToRelocate ? 'Yes' : 'No'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}