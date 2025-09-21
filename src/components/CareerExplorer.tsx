import React from 'react';
import { CareerPath, UserProfile } from '../types';
import { 
  ArrowLeft, 
  IndianRupee, 
  TrendingUp, 
  MapPin, 
  Users, 
  BookOpen,
  Star,
  Building,
  Clock,
  Award,
  Target
} from 'lucide-react';

interface CareerExplorerProps {
  career: CareerPath;
  onBack: () => void;
  onStartLearning: () => void;
  profile?: UserProfile;
}

export default function CareerExplorer({ career, onBack, onStartLearning, profile }: CareerExplorerProps) {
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
          
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{career.title}</h1>
                <div className="flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4" />
                  <span className="font-semibold">{career.matchPercentage}% match</span>
                </div>
              </div>
              <p className="text-lg text-gray-600 max-w-3xl">{career.description}</p>
            </div>
            
            <button
              onClick={onStartLearning}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Start Learning Path
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Metrics */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <IndianRupee className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Average Salary</div>
                    <div className="text-xl font-bold text-gray-900">{career.averageSalary}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Growth Projection</div>
                    <div className="text-xl font-bold text-gray-900">{career.growthProjection}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Match Score</div>
                    <div className="text-xl font-bold text-gray-900">{career.matchPercentage}%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Required Skills */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Required Skills</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Core Skills</h3>
                  <div className="space-y-2">
                    {career.requiredSkills.map((skill, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                        <Award className="w-5 h-5 text-blue-600" />
                        <span className="font-medium text-gray-900">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {career.skillsGap.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Skills to Develop</h3>
                    <div className="space-y-2">
                      {career.skillsGap.map((skill, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                          <Target className="w-5 h-5 text-orange-600" />
                          <span className="font-medium text-gray-900">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Learning Path Preview */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended Learning Path</h2>
              <div className="space-y-4">
                {career.learningPath.slice(0, 3).map((resource, index) => (
                  <div key={resource.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{resource.title}</h3>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{resource.type}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{resource.duration}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{resource.provider}</span>
                        </span>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      resource.priority === 'High' ? 'bg-red-100 text-red-700' :
                      resource.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {resource.priority}
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={onStartLearning}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  View Complete Learning Path
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job Roles */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Job Roles</h3>
              <div className="space-y-2">
                {career.jobRoles.map((role, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Companies */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Hiring Companies</h3>
              <div className="space-y-3">
                {career.companies.map((company, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Building className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-900">{company}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Locations */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Locations</h3>
              <div className="space-y-2">
                {career.location.map((loc, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <MapPin className="w-4 h-4 text-gray-600" />
                    <span className="font-medium text-gray-900">{loc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Card */}
            <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Ready to Start?</h3>
              <p className="text-blue-100 mb-4 text-sm">
                Begin your journey towards becoming a {career.title} with our personalized learning path.
              </p>
              <button
                onClick={onStartLearning}
                className="w-full py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Learning Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}