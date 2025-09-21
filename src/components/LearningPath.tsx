import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, Clock, Users, Award, CheckCircle, Play, Star, Target } from 'lucide-react';
import { LearningResource, UserProfile } from '../types';
import { aiService } from '../services/aiService';

interface LearningPathProps {
  onBack: () => void;
  profile?: UserProfile;
}

export default function LearningPath({ onBack, profile }: LearningPathProps) {
  const [learningPath, setLearningPath] = useState<LearningResource[]>([]);
  const [completedResources, setCompletedResources] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Course', 'Certification', 'Book', 'Project', 'Workshop'];

  useEffect(() => {
    loadLearningPath();
  }, []);

  const loadLearningPath = async () => {
    setLoading(true);
    try {
      if (profile) {
        // Generate personalized learning path based on user profile
        const personalizedPath = await aiService.generatePersonalizedLearningPath(profile);
        setLearningPath(personalizedPath);
      } else {
        // Fallback to generic learning path
        const genericPath: LearningResource[] = [
          {
            id: '1',
            title: 'Communication Skills for Professionals',
            type: 'Course',
            provider: 'Coursera',
            duration: '4 weeks',
            difficulty: 'Beginner',
            priority: 'High'
          },
          {
            id: '2',
            title: 'Complete Web Development Bootcamp',
            type: 'Course',
            provider: 'Udemy',
            duration: '6 months',
            difficulty: 'Beginner',
            priority: 'High'
          },
          {
            id: '3',
            title: 'Digital Marketing Fundamentals',
            type: 'Course',
            provider: 'Google',
            duration: '3 months',
            difficulty: 'Beginner',
            priority: 'Medium'
          }
        ];
        setLearningPath(genericPath);
      }
    } catch (error) {
      console.error('Error loading learning path:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompletion = (resourceId: string) => {
    setCompletedResources(prev => {
      const newSet = new Set(prev);
      if (newSet.has(resourceId)) {
        newSet.delete(resourceId);
      } else {
        newSet.add(resourceId);
      }
      return newSet;
    });
  };

  const filteredResources = selectedCategory === 'All' 
    ? learningPath 
    : learningPath.filter(resource => resource.type === selectedCategory);

  const completionPercentage = Math.round((completedResources.size / learningPath.length) * 100);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Course': return BookOpen;
      case 'Certification': return Award;
      case 'Book': return BookOpen;
      case 'Project': return Target;
      case 'Workshop': return Users;
      default: return BookOpen;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">
            {profile 
              ? `Analyzing ${profile.name}'s profile and generating personalized recommendations...`
              : 'Loading your personalized learning path...'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Your Learning Path</h1>
              <p className="text-lg text-gray-600">
                {profile 
                  ? `Personalized for ${profile.name} based on your interests and goals`
                  : 'Personalized recommendations to achieve your career goals'
                }
              </p>
              {profile && (
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <span>Education: {profile.education}</span>
                  <span>•</span>
                  <span>Interests: {profile.interests.slice(0, 3).join(', ')}</span>
                  <span>•</span>
                  <span>Location: {profile.location}</span>
                </div>
              )}
            </div>
            
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{completionPercentage}%</div>
              <div className="text-sm text-gray-500">Complete</div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Personalized Insights */}
        {profile && (
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-6 mb-8 text-white">
            <h2 className="text-xl font-bold mb-4">🎯 Your Personalized Learning Journey</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <h3 className="font-semibold mb-2">Based on Your Interests</h3>
                <p className="text-sm text-blue-100">
                  We've curated courses in {profile.interests.slice(0, 2).join(' and ')} to match your passions
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <h3 className="font-semibold mb-2">Skill Development Focus</h3>
                <p className="text-sm text-blue-100">
                  Building on your {profile.skills.length} existing skills to accelerate your growth
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Progress Overview */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Progress Overview</h2>
            <span className="text-sm text-gray-500">{completedResources.size} of {learningPath.length} completed</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div
              className="bg-gradient-to-r from-blue-600 to-teal-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{learningPath.filter(r => r.priority === 'High').length}</div>
              <div className="text-sm text-blue-700">High Priority</div>
            </div>
            <div className="p-4 bg-teal-50 rounded-lg">
              <div className="text-2xl font-bold text-teal-600">{learningPath.filter(r => r.type === 'Course').length}</div>
              <div className="text-sm text-teal-700">Courses</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{learningPath.filter(r => r.type === 'Certification').length}</div>
              <div className="text-sm text-purple-700">Certifications</div>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{learningPath.filter(r => r.type === 'Project').length}</div>
              <div className="text-sm text-orange-700">Projects</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Type</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Resources */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {filteredResources.map((resource) => {
                const Icon = getTypeIcon(resource.type);
                const isCompleted = completedResources.has(resource.id);
                
                return (
                  <div
                    key={resource.id}
                    className={`bg-white rounded-2xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl ${
                      isCompleted ? 'ring-2 ring-green-200 bg-green-50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          isCompleted ? 'bg-green-100' : 'bg-blue-100'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-6 h-6 text-green-600" />
                          ) : (
                            <Icon className="w-6 h-6 text-blue-600" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className={`text-xl font-semibold ${
                              isCompleted ? 'text-green-900 line-through' : 'text-gray-900'
                            }`}>
                              {resource.title}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                              getPriorityColor(resource.priority)
                            }`}>
                              {resource.priority}
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                            <span className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{resource.provider}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{resource.duration}</span>
                            </span>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              getDifficultyColor(resource.difficulty)
                            }`}>
                              {resource.difficulty}
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => toggleCompletion(resource.id)}
                              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                isCompleted
                                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                              }`}
                            >
                              {isCompleted ? 'Completed' : 'Mark Complete'}
                            </button>
                            
                            {resource.url && (
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center space-x-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                              >
                                <Play className="w-4 h-4" />
                                <span>Start</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}