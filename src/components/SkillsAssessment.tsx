import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Clock, Target, Award, TrendingUp } from 'lucide-react';

interface SkillsAssessmentProps {
  onBack: () => void;
  onComplete: (results: AssessmentResults) => void;
}

interface Question {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

interface AssessmentResults {
  overallScore: number;
  categoryScores: { [key: string]: number };
  strengths: string[];
  improvements: string[];
  recommendations: string[];
}

export default function SkillsAssessment({ onBack, onComplete }: SkillsAssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<AssessmentResults | null>(null);

  const questions: Question[] = [
    {
      id: '1',
      category: 'Technical Skills',
      question: 'Which of the following is NOT a JavaScript framework?',
      options: ['React', 'Angular', 'Vue.js', 'Django'],
      correctAnswer: 3,
      difficulty: 'Easy'
    },
    {
      id: '2',
      category: 'Problem Solving',
      question: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      id: '3',
      category: 'Data Analysis',
      question: 'Which Python library is primarily used for data manipulation?',
      options: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
      correctAnswer: 1,
      difficulty: 'Easy'
    },
    {
      id: '4',
      category: 'Communication',
      question: 'What is the most important aspect of presenting technical information to non-technical stakeholders?',
      options: ['Using technical jargon', 'Simplifying complex concepts', 'Showing detailed code', 'Focusing on implementation'],
      correctAnswer: 1,
      difficulty: 'Medium'
    },
    {
      id: '5',
      category: 'Leadership',
      question: 'What is the key characteristic of effective team leadership?',
      options: ['Making all decisions alone', 'Delegating without follow-up', 'Empowering team members', 'Avoiding conflicts'],
      correctAnswer: 2,
      difficulty: 'Medium'
    }
  ];

  React.useEffect(() => {
    if (!isCompleted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isCompleted) {
      handleNext();
    }
  }, [timeLeft, isCompleted]);

  const handleAnswer = (answerIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(30);
    } else {
      completeAssessment();
    }
  };

  const completeAssessment = () => {
    // Calculate results
    const categoryScores: { [key: string]: number } = {};
    const categoryTotals: { [key: string]: number } = {};
    
    questions.forEach(question => {
      const category = question.category;
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (!categoryScores[category]) {
        categoryScores[category] = 0;
        categoryTotals[category] = 0;
      }
      
      categoryTotals[category]++;
      if (isCorrect) {
        categoryScores[category]++;
      }
    });

    // Convert to percentages
    Object.keys(categoryScores).forEach(category => {
      categoryScores[category] = Math.round((categoryScores[category] / categoryTotals[category]) * 100);
    });

    const overallScore = Math.round(
      Object.values(categoryScores).reduce((sum, score) => sum + score, 0) / Object.keys(categoryScores).length
    );

    const strengths = Object.entries(categoryScores)
      .filter(([_, score]) => score >= 70)
      .map(([category, _]) => category);

    const improvements = Object.entries(categoryScores)
      .filter(([_, score]) => score < 70)
      .map(([category, _]) => category);

    const assessmentResults: AssessmentResults = {
      overallScore,
      categoryScores,
      strengths,
      improvements,
      recommendations: [
        'Focus on improving weak areas through targeted learning',
        'Practice coding problems daily to enhance problem-solving skills',
        'Join online communities to improve communication skills',
        'Take on leadership roles in projects to develop management skills'
      ]
    };

    setResults(assessmentResults);
    setIsCompleted(true);
    onComplete(assessmentResults);
  };

  if (isCompleted && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessment Complete!</h1>
            <p className="text-lg text-gray-600">Here are your personalized results</p>
          </div>

          {/* Overall Score */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Overall Score</h2>
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(results.overallScore / 100) * 314} 314`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#14B8A6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">{results.overallScore}%</span>
              </div>
            </div>
            <p className="text-gray-600">
              {results.overallScore >= 80 ? 'Excellent performance!' :
               results.overallScore >= 60 ? 'Good job! Room for improvement.' :
               'Keep learning and practicing!'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Category Scores */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Category Breakdown</h3>
              <div className="space-y-4">
                {Object.entries(results.categoryScores).map(([category, score]) => (
                  <div key={category}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">{category}</span>
                      <span className="text-sm font-semibold text-gray-600">{score}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-teal-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Improvements */}
            <div className="space-y-6">
              {results.strengths.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <h3 className="text-xl font-bold text-gray-900">Strengths</h3>
                  </div>
                  <div className="space-y-2">
                    {results.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-green-700 font-medium">{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.improvements.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Target className="w-6 h-6 text-orange-600" />
                    <h3 className="text-xl font-bold text-gray-900">Areas to Improve</h3>
                  </div>
                  <div className="space-y-2">
                    {results.improvements.map((improvement, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-orange-50 rounded-lg">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-orange-700 font-medium">{improvement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900">Recommendations</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {results.recommendations.map((recommendation, index) => (
                <div key={index} className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-700">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Skills Assessment</h1>
              <p className="text-gray-600">Question {currentQuestion + 1} of {questions.length}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="w-5 h-5" />
                <span className="font-mono text-lg">{timeLeft}s</span>
              </div>
              <div className="w-16 h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {questions[currentQuestion].category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                questions[currentQuestion].difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                questions[currentQuestion].difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {questions[currentQuestion].difficulty}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {questions[currentQuestion].question}
            </h2>
          </div>

          <div className="space-y-3 mb-8">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
                  answers[questions[currentQuestion].id] === index
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[questions[currentQuestion].id] === index
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {answers[questions[currentQuestion].id] === index && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              {Object.keys(answers).length} of {questions.length} questions answered
            </div>
            
            <button
              onClick={handleNext}
              disabled={answers[questions[currentQuestion].id] === undefined}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                answers[questions[currentQuestion].id] !== undefined
                  ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:shadow-lg transform hover:scale-105'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Complete Assessment' : 'Next Question'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}