import React, { useState, useEffect } from 'react';
import { UserProfile, CareerPath, MarketTrend } from '../types';
import { aiService } from '../services/aiService';
import { 
  User, 
  TrendingUp, 
  Target, 
  BookOpen, 
  Award, 
  MapPin,
  Clock,
  IndianRupee,
  Users,
  Sparkles,
  ChevronRight,
  Star
} from 'lucide-react';

interface DashboardProps {
  profile: UserProfile;
  onExploreCareer: (career: CareerPath) => void;
  onTakeAssessment: () => void;
  onViewLearningPath: () => void;
  onViewProfile: () => void;
}

export default function Dashboard({ profile, onExploreCareer, onTakeAssessment, onViewLearningPath, onViewProfile }: DashboardProps) {
  const [recommendations, setRecommendations] = useState<CareerPath[]>([]);
  const [marketTrends, setMarketTrends] = useState<MarketTrend[]>([]);
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [profile]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [careerRecs, trends, personalInsights] = await Promise.all([
        aiService.generateCareerRecommendations(profile),
        aiService.getMarketTrends(),
        aiService.generatePersonalizedInsights(profile)
      ]);
      
      setRecommendations(careerRecs.slice(0, 3)); // Top 3 recommendations
      setMarketTrends(trends.slice(0, 5));
      setInsights(personalInsights);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Analyzing your profile with AI...</p>
        </div>
      </div>
    );
  }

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
            <div className="flex items-center space-x-4">
              <button
                onClick={onViewProfile}
                className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl flex items-center justify-center hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <User className="w-6 h-6 text-white" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">Welcome back, {profile.name}!</h1>
                <p className="text-blue-200">Here's your personalized career dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm text-blue-200">Profile Completion</div>
                <div className="text-lg font-semibold text-green-600">95%</div>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* AI Insights */}
        <div className="bg-gradient-to-r from-blue-600/20 to-teal-600/20 backdrop-blur-lg rounded-2xl p-6 mb-8 text-white border border-blue-500/30">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <h2 className="text-xl font-semibold">AI-Powered Insights</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {insights.map((insight, index) => (
              <div key={index} className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <p className="text-sm">{insight}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Top Career Recommendations */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Recommended Career Paths</h2>
                <span className="text-sm text-blue-200">Based on your profile</span>
              </div>
              
              <div className="space-y-4">
                {recommendations.map((career) => (
                  <div key={career.id} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-200 cursor-pointer"
                       onClick={() => onExploreCareer(career)}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-white">{career.title}</h3>
                          <div className="flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm">
                            <Star className="w-4 h-4" />
                            <span>{career.matchPercentage}% match</span>
                          </div>
                        </div>
                        <p className="text-blue-200 mb-3">{career.description}</p>
                        
                        <div className="flex items-center space-x-6 text-sm text-blue-300">
                          <div className="flex items-center space-x-1">
                            <IndianRupee className="w-4 h-4" />
                            <span>{career.averageSalary}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="w-4 h-4" />
                            <span>{career.growthProjection}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{career.location.slice(0, 2).join(', ')}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-blue-300" />
                    </div>
                    
                    {career.skillsGap.length > 0 && (
                      <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3">
                        <p className="text-sm text-orange-300 font-medium mb-1">Skills to develop:</p>
                        <div className="flex flex-wrap gap-1">
                          {career.skillsGap.slice(0, 3).map((skill) => (
                            <span key={skill} className="bg-orange-500/20 text-orange-300 px-2 py-1 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                          {career.skillsGap.length > 3 && (
                            <span className="text-orange-300 text-xs">+{career.skillsGap.length - 3} more</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Market Trends */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">Market Trends</h2>
              <div className="space-y-4">
                {marketTrends.map((trend, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{trend.skill}</h3>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-blue-200">
                        <span>Demand: {trend.demand}%</span>
                        <span>Growth: +{trend.growth}%</span>
                        <span>{trend.averageSalary}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-blue-600">{trend.jobOpenings.toLocaleString()}</div>
                      <div className="text-xs text-blue-300">job openings</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={onTakeAssessment}
                  className="w-full flex items-center space-x-3 p-3 bg-blue-600/20 text-blue-300 rounded-lg hover:bg-blue-600/30 transition-colors border border-blue-500/30"
                >
                  <Target className="w-5 h-5" />
                  <span>Take Skills Assessment</span>
                </button>
                <button
                  onClick={onViewLearningPath}
                  className="w-full flex items-center space-x-3 p-3 bg-teal-600/20 text-teal-300 rounded-lg hover:bg-teal-600/30 transition-colors border border-teal-500/30"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>View Learning Path</span>
                </button>
                <button
                  onClick={onViewProfile}
                  className="w-full flex items-center space-x-3 p-3 bg-purple-600/20 text-purple-300 rounded-lg hover:bg-purple-600/30 transition-colors border border-purple-500/30"
                >
                  <User className="w-5 h-5" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Profile Summary</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-blue-200">Education</div>
                  <div className="font-medium text-white">{profile.education}</div>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Location</div>
                  <div className="font-medium text-white">{profile.location}</div>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Skills</div>
                  <div className="font-medium text-white">{profile.skills.length} skills</div>
                </div>
                <div>
                  <div className="text-sm text-blue-200">Interests</div>
                  <div className="font-medium text-white">{profile.interests.length} areas</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-blue-200">Profile completed</span>
                  <span className="text-blue-300">2 min ago</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-200">AI analysis completed</span>
                  <span className="text-blue-300">5 min ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}