import { UserProfile, CareerPath, MarketTrend, LearningResource } from '../types';

// Enhanced AI service with field-specific recommendations
class AIService {
  private apiKey = 'AIzaSyAlPlqTRx7kRbh8ysX6tSCWcdePnEbUeVg'; // Replace with actual API key
  
  async generateCareerRecommendations(profile: UserProfile): Promise<CareerPath[]> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Analyze user's educational background and interests
    const educationField = this.analyzeEducationField(profile);
    const interestCategories = this.categorizeInterests(profile.interests);
    
    // Generate field-specific recommendations
    let recommendations: CareerPath[] = [];
    
    if (educationField === 'Commerce') {
      recommendations = this.getCommerceRecommendations(profile, interestCategories);
    } else if (educationField === 'Science') {
      recommendations = this.getScienceRecommendations(profile, interestCategories);
    } else if (educationField === 'Arts') {
      recommendations = this.getArtsRecommendations(profile, interestCategories);
    } else if (educationField === 'Technology') {
      recommendations = this.getTechnologyRecommendations(profile, interestCategories);
    } else {
      // Mixed or unclear background - provide diverse recommendations
      recommendations = this.getMixedRecommendations(profile, interestCategories);
    }
    
    // Calculate match percentages based on user profile
    recommendations = recommendations.map(career => ({
      ...career,
      matchPercentage: this.calculateMatchPercentage(career, profile),
      skillsGap: this.calculateSkillsGap(profile.skills, career.requiredSkills)
    }));

    return recommendations.sort((a, b) => b.matchPercentage - a.matchPercentage);
  }

  private analyzeEducationField(profile: UserProfile): string {
    const education = profile.education.toLowerCase();
    const interests = profile.interests.map(i => i.toLowerCase());
    
    // Check for commerce indicators
    const commerceKeywords = ['commerce', 'business', 'accounting', 'finance', 'economics', 'marketing'];
    const hasCommerceEducation = commerceKeywords.some(keyword => education.includes(keyword));
    const hasCommerceInterests = interests.some(interest => 
      ['finance', 'business', 'marketing', 'entrepreneurship'].includes(interest.toLowerCase())
    );
    
    // Check for science indicators
    const scienceKeywords = ['science', 'physics', 'chemistry', 'biology', 'mathematics', 'engineering'];
    const hasScienceEducation = scienceKeywords.some(keyword => education.includes(keyword));
    const hasScienceInterests = interests.some(interest => 
      ['healthcare', 'research', 'technology', 'data science', 'artificial intelligence'].includes(interest.toLowerCase())
    );
    
    // Check for arts indicators
    const artsKeywords = ['arts', 'humanities', 'literature', 'history', 'psychology', 'sociology'];
    const hasArtsEducation = artsKeywords.some(keyword => education.includes(keyword));
    const hasArtsInterests = interests.some(interest => 
      ['arts', 'media', 'design', 'education', 'social impact'].includes(interest.toLowerCase())
    );
    
    // Check for technology indicators
    const techKeywords = ['computer', 'information technology', 'software', 'engineering'];
    const hasTechEducation = techKeywords.some(keyword => education.includes(keyword));
    const hasTechInterests = interests.some(interest => 
      ['technology', 'artificial intelligence', 'data science'].includes(interest.toLowerCase())
    );
    
    // Determine primary field
    if (hasCommerceEducation || hasCommerceInterests) return 'Commerce';
    if (hasScienceEducation || hasScienceInterests) return 'Science';
    if (hasArtsEducation || hasArtsInterests) return 'Arts';
    if (hasTechEducation || hasTechInterests) return 'Technology';
    
    return 'Mixed';
  }

  private categorizeInterests(interests: string[]): { [key: string]: string[] } {
    const categories = {
      business: ['Finance', 'Marketing', 'Entrepreneurship', 'Business'],
      technology: ['Technology', 'Artificial Intelligence', 'Data Science'],
      healthcare: ['Healthcare'],
      creative: ['Design', 'Arts', 'Media'],
      social: ['Education', 'Social Impact'],
      analytical: ['Research', 'Data Science']
    };
    
    const result: { [key: string]: string[] } = {};
    
    Object.entries(categories).forEach(([category, keywords]) => {
      const matchedInterests = interests.filter(interest => 
        keywords.some(keyword => interest.toLowerCase().includes(keyword.toLowerCase()))
      );
      if (matchedInterests.length > 0) {
        result[category] = matchedInterests;
      }
    });
    
    return result;
  }

  private getCommerceRecommendations(profile: UserProfile, interests: { [key: string]: string[] }): CareerPath[] {
    const recommendations: CareerPath[] = [
      {
        id: 'ca-1',
        title: 'Chartered Accountant (CA)',
        description: 'Become a financial expert handling auditing, taxation, and financial advisory services',
        matchPercentage: 0,
        averageSalary: '₹8-25 LPA',
        growthProjection: '+15% by 2030',
        requiredSkills: ['Accounting', 'Taxation', 'Financial Analysis', 'Audit', 'Business Law'],
        skillsGap: [],
        learningPath: [
          {
            id: 'ca-course',
            title: 'CA Foundation Course',
            type: 'Certification',
            provider: 'ICAI',
            duration: '8 months',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['Chartered Accountant', 'Financial Analyst', 'Tax Consultant', 'Audit Manager'],
        companies: ['Deloitte', 'PwC', 'KPMG', 'EY', 'Grant Thornton'],
        location: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune']
      },
      {
        id: 'banking-1',
        title: 'Banking & Financial Services',
        description: 'Build a career in banking operations, investment banking, or financial planning',
        matchPercentage: 0,
        averageSalary: '₹6-18 LPA',
        growthProjection: '+12% by 2030',
        requiredSkills: ['Banking Operations', 'Financial Planning', 'Risk Management', 'Customer Service', 'Regulatory Compliance'],
        skillsGap: [],
        learningPath: [
          {
            id: 'banking-cert',
            title: 'Certified Banking Professional',
            type: 'Certification',
            provider: 'IIBF',
            duration: '6 months',
            difficulty: 'Beginner',
            priority: 'High'
          }
        ],
        jobRoles: ['Bank Manager', 'Investment Advisor', 'Credit Analyst', 'Relationship Manager'],
        companies: ['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra'],
        location: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai']
      },
      {
        id: 'mba-finance',
        title: 'MBA in Finance',
        description: 'Advanced business education focusing on financial management and corporate finance',
        matchPercentage: 0,
        averageSalary: '₹12-30 LPA',
        growthProjection: '+18% by 2030',
        requiredSkills: ['Financial Management', 'Investment Analysis', 'Corporate Finance', 'Strategic Planning', 'Leadership'],
        skillsGap: [],
        learningPath: [
          {
            id: 'mba-prep',
            title: 'MBA Entrance Preparation',
            type: 'Course',
            provider: 'Various Institutes',
            duration: '12 months',
            difficulty: 'Advanced',
            priority: 'High'
          }
        ],
        jobRoles: ['Finance Manager', 'Investment Banker', 'Financial Consultant', 'CFO'],
        companies: ['Goldman Sachs', 'JP Morgan', 'Citibank', 'HSBC', 'Standard Chartered'],
        location: ['Mumbai', 'Delhi', 'Bangalore', 'Pune']
      }
    ];

    // Add marketing/business recommendations if user has those interests
    if (interests.business && interests.business.some(i => i.toLowerCase().includes('marketing'))) {
      recommendations.push({
        id: 'digital-marketing',
        title: 'Digital Marketing Specialist',
        description: 'Create and manage digital marketing campaigns across various platforms',
        matchPercentage: 0,
        averageSalary: '₹4-12 LPA',
        growthProjection: '+25% by 2030',
        requiredSkills: ['Digital Marketing', 'SEO/SEM', 'Social Media Marketing', 'Content Marketing', 'Analytics'],
        skillsGap: [],
        learningPath: [
          {
            id: 'digital-marketing-cert',
            title: 'Google Digital Marketing Certificate',
            type: 'Certification',
            provider: 'Google',
            duration: '4 months',
            difficulty: 'Beginner',
            priority: 'High'
          }
        ],
        jobRoles: ['Digital Marketing Manager', 'SEO Specialist', 'Social Media Manager', 'Content Strategist'],
        companies: ['Flipkart', 'Amazon', 'Zomato', 'Swiggy', 'Paytm'],
        location: ['Bangalore', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad']
      });
    }

    return recommendations;
  }

  private getScienceRecommendations(profile: UserProfile, interests: { [key: string]: string[] }): CareerPath[] {
    const recommendations: CareerPath[] = [];

    // Medical field recommendations
    if (interests.healthcare || profile.interests.some(i => i.toLowerCase().includes('healthcare'))) {
      recommendations.push({
        id: 'doctor-1',
        title: 'Medical Doctor (MBBS)',
        description: 'Pursue a career in medicine to diagnose, treat, and care for patients',
        matchPercentage: 0,
        averageSalary: '₹8-25 LPA',
        growthProjection: '+20% by 2030',
        requiredSkills: ['Medical Knowledge', 'Patient Care', 'Diagnosis', 'Surgery', 'Communication'],
        skillsGap: [],
        learningPath: [
          {
            id: 'neet-prep',
            title: 'NEET Preparation',
            type: 'Course',
            provider: 'Medical Coaching Institutes',
            duration: '12 months',
            difficulty: 'Advanced',
            priority: 'High'
          }
        ],
        jobRoles: ['General Physician', 'Specialist Doctor', 'Surgeon', 'Medical Researcher'],
        companies: ['AIIMS', 'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare', 'Manipal Hospitals'],
        location: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad']
      });

      recommendations.push({
        id: 'pharmacy-1',
        title: 'Pharmacy & Pharmaceutical Sciences',
        description: 'Work in drug development, clinical research, or pharmaceutical manufacturing',
        matchPercentage: 0,
        averageSalary: '₹4-15 LPA',
        growthProjection: '+18% by 2030',
        requiredSkills: ['Pharmaceutical Knowledge', 'Drug Development', 'Quality Control', 'Regulatory Affairs', 'Research'],
        skillsGap: [],
        learningPath: [
          {
            id: 'pharma-degree',
            title: 'B.Pharm Degree',
            type: 'Course',
            provider: 'Pharmacy Colleges',
            duration: '4 years',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['Pharmacist', 'Drug Inspector', 'Clinical Research Associate', 'Pharmaceutical Sales'],
        companies: ['Sun Pharma', 'Dr. Reddy\'s', 'Cipla', 'Lupin', 'Biocon'],
        location: ['Mumbai', 'Hyderabad', 'Bangalore', 'Ahmedabad', 'Chennai']
      });
    }

    // Engineering recommendations
    if (interests.technology || profile.interests.some(i => ['technology', 'engineering'].includes(i.toLowerCase()))) {
      recommendations.push({
        id: 'engineering-1',
        title: 'Engineering (B.Tech/B.E.)',
        description: 'Pursue engineering in various specializations like Computer Science, Mechanical, or Electrical',
        matchPercentage: 0,
        averageSalary: '₹6-20 LPA',
        growthProjection: '+22% by 2030',
        requiredSkills: ['Technical Skills', 'Problem Solving', 'Mathematics', 'Programming', 'Design'],
        skillsGap: [],
        learningPath: [
          {
            id: 'jee-prep',
            title: 'JEE Preparation',
            type: 'Course',
            provider: 'Engineering Coaching Institutes',
            duration: '12 months',
            difficulty: 'Advanced',
            priority: 'High'
          }
        ],
        jobRoles: ['Software Engineer', 'Mechanical Engineer', 'Electrical Engineer', 'Civil Engineer'],
        companies: ['TCS', 'Infosys', 'Wipro', 'L&T', 'Mahindra'],
        location: ['Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai']
      });
    }

    // Research recommendations
    if (interests.analytical || profile.interests.some(i => i.toLowerCase().includes('research'))) {
      recommendations.push({
        id: 'research-1',
        title: 'Scientific Research & Development',
        description: 'Conduct research in various scientific fields and contribute to innovation',
        matchPercentage: 0,
        averageSalary: '₹5-18 LPA',
        growthProjection: '+15% by 2030',
        requiredSkills: ['Research Methodology', 'Data Analysis', 'Scientific Writing', 'Laboratory Skills', 'Critical Thinking'],
        skillsGap: [],
        learningPath: [
          {
            id: 'research-methods',
            title: 'Research Methodology Course',
            type: 'Course',
            provider: 'Universities',
            duration: '6 months',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['Research Scientist', 'Lab Technician', 'R&D Engineer', 'Data Analyst'],
        companies: ['ISRO', 'DRDO', 'CSIR', 'Tata Research', 'IIT Research Labs'],
        location: ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad']
      });
    }

    return recommendations;
  }

  private getArtsRecommendations(profile: UserProfile, interests: { [key: string]: string[] }): CareerPath[] {
    const recommendations: CareerPath[] = [
      {
        id: 'journalism-1',
        title: 'Journalism & Mass Communication',
        description: 'Work in media, journalism, public relations, or content creation',
        matchPercentage: 0,
        averageSalary: '₹3-12 LPA',
        growthProjection: '+10% by 2030',
        requiredSkills: ['Writing', 'Communication', 'Research', 'Media Production', 'Digital Media'],
        skillsGap: [],
        learningPath: [
          {
            id: 'journalism-degree',
            title: 'Bachelor in Journalism',
            type: 'Course',
            provider: 'Media Colleges',
            duration: '3 years',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['Journalist', 'Content Writer', 'PR Executive', 'Social Media Manager'],
        companies: ['Times of India', 'NDTV', 'Zee Media', 'India Today', 'The Hindu'],
        location: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata']
      },
      {
        id: 'psychology-1',
        title: 'Psychology & Counseling',
        description: 'Help people with mental health, counseling, and psychological support',
        matchPercentage: 0,
        averageSalary: '₹4-15 LPA',
        growthProjection: '+25% by 2030',
        requiredSkills: ['Psychology', 'Counseling', 'Communication', 'Empathy', 'Research'],
        skillsGap: [],
        learningPath: [
          {
            id: 'psychology-degree',
            title: 'Bachelor in Psychology',
            type: 'Course',
            provider: 'Universities',
            duration: '3 years',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['Clinical Psychologist', 'Counselor', 'HR Specialist', 'Therapist'],
        companies: ['Hospitals', 'NGOs', 'Corporate HR', 'Private Practice', 'Educational Institutions'],
        location: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai']
      },
      {
        id: 'teaching-1',
        title: 'Education & Teaching',
        description: 'Shape future generations through teaching and educational leadership',
        matchPercentage: 0,
        averageSalary: '₹3-10 LPA',
        growthProjection: '+8% by 2030',
        requiredSkills: ['Subject Knowledge', 'Teaching Methods', 'Communication', 'Patience', 'Leadership'],
        skillsGap: [],
        learningPath: [
          {
            id: 'bed-degree',
            title: 'Bachelor of Education (B.Ed)',
            type: 'Course',
            provider: 'Education Colleges',
            duration: '2 years',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['School Teacher', 'College Professor', 'Educational Consultant', 'Principal'],
        companies: ['Government Schools', 'Private Schools', 'Colleges', 'EdTech Companies', 'Coaching Institutes'],
        location: ['All Major Cities', 'Rural Areas', 'Online Platforms']
      }
    ];

    // Add creative recommendations if user has creative interests
    if (interests.creative) {
      recommendations.push({
        id: 'graphic-design',
        title: 'Graphic Design & Visual Arts',
        description: 'Create visual content for digital and print media',
        matchPercentage: 0,
        averageSalary: '₹3-10 LPA',
        growthProjection: '+20% by 2030',
        requiredSkills: ['Graphic Design', 'Adobe Creative Suite', 'Typography', 'Branding', 'Creativity'],
        skillsGap: [],
        learningPath: [
          {
            id: 'design-course',
            title: 'Graphic Design Certification',
            type: 'Course',
            provider: 'Design Institutes',
            duration: '6 months',
            difficulty: 'Beginner',
            priority: 'High'
          }
        ],
        jobRoles: ['Graphic Designer', 'UI/UX Designer', 'Brand Designer', 'Art Director'],
        companies: ['Design Studios', 'Advertising Agencies', 'Tech Companies', 'Media Houses', 'Freelance'],
        location: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai']
      });
    }

    return recommendations;
  }

  private getTechnologyRecommendations(profile: UserProfile, interests: { [key: string]: string[] }): CareerPath[] {
    return [
      {
        id: 'software-dev-1',
        title: 'Software Development',
        description: 'Build applications, websites, and software solutions using modern technologies',
        matchPercentage: 0,
        averageSalary: '₹6-20 LPA',
        growthProjection: '+25% by 2030',
        requiredSkills: ['Programming', 'Web Development', 'Database Management', 'Problem Solving', 'Version Control'],
        skillsGap: [],
        learningPath: [
          {
            id: 'fullstack-course',
            title: 'Full Stack Development Bootcamp',
            type: 'Course',
            provider: 'Coding Bootcamps',
            duration: '6 months',
            difficulty: 'Intermediate',
            priority: 'High'
          }
        ],
        jobRoles: ['Software Developer', 'Full Stack Developer', 'Frontend Developer', 'Backend Developer'],
        companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Zomato'],
        location: ['Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai']
      },
      {
        id: 'data-science-1',
        title: 'Data Science & Analytics',
        description: 'Extract insights from data to drive business decisions and innovation',
        matchPercentage: 0,
        averageSalary: '₹8-25 LPA',
        growthProjection: '+35% by 2030',
        requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'Data Visualization', 'SQL'],
        skillsGap: [],
        learningPath: [
          {
            id: 'data-science-course',
            title: 'Data Science Specialization',
            type: 'Course',
            provider: 'Coursera/edX',
            duration: '8 months',
            difficulty: 'Advanced',
            priority: 'High'
          }
        ],
        jobRoles: ['Data Scientist', 'Data Analyst', 'ML Engineer', 'Business Analyst'],
        companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Ola'],
        location: ['Bangalore', 'Hyderabad', 'Delhi', 'Mumbai', 'Pune']
      },
      {
        id: 'cybersecurity-1',
        title: 'Cybersecurity Specialist',
        description: 'Protect organizations from cyber threats and ensure data security',
        matchPercentage: 0,
        averageSalary: '₹7-18 LPA',
        growthProjection: '+30% by 2030',
        requiredSkills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Incident Response', 'Compliance'],
        skillsGap: [],
        learningPath: [
          {
            id: 'cybersecurity-cert',
            title: 'Certified Ethical Hacker (CEH)',
            type: 'Certification',
            provider: 'EC-Council',
            duration: '4 months',
            difficulty: 'Advanced',
            priority: 'High'
          }
        ],
        jobRoles: ['Security Analyst', 'Ethical Hacker', 'Security Consultant', 'CISO'],
        companies: ['IBM', 'Accenture', 'Deloitte', 'TCS', 'Wipro'],
        location: ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai']
      }
    ];
  }

  private getMixedRecommendations(profile: UserProfile, interests: { [key: string]: string[] }): CareerPath[] {
    // Provide a diverse set of recommendations when field is unclear
    const allRecommendations = [
      ...this.getCommerceRecommendations(profile, interests).slice(0, 2),
      ...this.getScienceRecommendations(profile, interests).slice(0, 2),
      ...this.getTechnologyRecommendations(profile, interests).slice(0, 2)
    ];
    
    return allRecommendations;
  }

  private calculateMatchPercentage(career: CareerPath, profile: UserProfile): number {
    let score = 0;
    let maxScore = 0;

    // Education alignment (30% weight)
    maxScore += 30;
    const educationField = this.analyzeEducationField(profile);
    if (career.title.toLowerCase().includes(educationField.toLowerCase()) || 
        career.description.toLowerCase().includes(educationField.toLowerCase())) {
      score += 30;
    } else if (educationField === 'Mixed') {
      score += 15; // Partial match for mixed backgrounds
    }

    // Interest alignment (40% weight)
    maxScore += 40;
    const matchingInterests = profile.interests.filter(interest =>
      career.description.toLowerCase().includes(interest.toLowerCase()) ||
      career.requiredSkills.some(skill => skill.toLowerCase().includes(interest.toLowerCase()))
    );
    score += Math.min(40, (matchingInterests.length / profile.interests.length) * 40);

    // Skills alignment (20% weight)
    maxScore += 20;
    const userSkillNames = profile.skills.map(s => s.name.toLowerCase());
    const matchingSkills = career.requiredSkills.filter(skill =>
      userSkillNames.some(userSkill => userSkill.includes(skill.toLowerCase()))
    );
    score += Math.min(20, (matchingSkills.length / career.requiredSkills.length) * 20);

    // Location preference (10% weight)
    maxScore += 10;
    if (career.location.includes(profile.location) || profile.workPreferences?.willingToRelocate) {
      score += 10;
    }

    return Math.round((score / maxScore) * 100);
  }

  async getMarketTrends(): Promise<MarketTrend[]> {
    // Enhanced market trends with field-specific data
    return [
      { skill: 'Artificial Intelligence', demand: 95, growth: 45, averageSalary: '₹15-25 LPA', jobOpenings: 12500 },
      { skill: 'Data Science', demand: 88, growth: 35, averageSalary: '₹10-18 LPA', jobOpenings: 15000 },
      { skill: 'Digital Marketing', demand: 85, growth: 25, averageSalary: '₹4-12 LPA', jobOpenings: 20000 },
      { skill: 'Healthcare', demand: 82, growth: 20, averageSalary: '₹8-25 LPA', jobOpenings: 18000 },
      { skill: 'Financial Services', demand: 78, growth: 15, averageSalary: '₹6-18 LPA', jobOpenings: 22000 },
      { skill: 'Cybersecurity', demand: 85, growth: 30, averageSalary: '₹8-16 LPA', jobOpenings: 8500 },
      { skill: 'Content Creation', demand: 75, growth: 22, averageSalary: '₹3-10 LPA', jobOpenings: 16000 }
    ];
  }

  async generatePersonalizedInsights(profile: UserProfile): Promise<string[]> {
    const educationField = this.analyzeEducationField(profile);
    const insights: string[] = [];

    // Field-specific insights
    if (educationField === 'Commerce') {
      insights.push(`Your commerce background opens doors to finance, banking, and business management roles`);
      insights.push(`Consider pursuing professional certifications like CA, CMA, or CS to enhance your credentials`);
    } else if (educationField === 'Science') {
      insights.push(`Your science background provides strong analytical skills valued across multiple industries`);
      insights.push(`Consider specializing in emerging fields like biotechnology, data science, or healthcare technology`);
    } else if (educationField === 'Arts') {
      insights.push(`Your arts background develops critical thinking and communication skills highly valued in today's market`);
      insights.push(`Digital media and content creation are rapidly growing fields perfect for arts graduates`);
    } else if (educationField === 'Technology') {
      insights.push(`Your technical background aligns perfectly with India's growing IT and startup ecosystem`);
      insights.push(`Focus on emerging technologies like AI, blockchain, and cloud computing for maximum growth potential`);
    }

    // Location-based insights
    insights.push(`The ${profile.location} job market shows strong growth in your areas of interest`);
    
    // Skills-based insights
    if (profile.skills.length > 5) {
      insights.push(`Your diverse skill set gives you flexibility to explore multiple career paths`);
    } else {
      insights.push(`Focus on building 2-3 core skills deeply rather than spreading too thin`);
    }

    return insights;
  }

  private calculateSkillsGap(userSkills: any[], requiredSkills: string[]): string[] {
    const userSkillNames = userSkills.map(skill => skill.name.toLowerCase());
    return requiredSkills.filter(skill => 
      !userSkillNames.some(userSkill => userSkill.includes(skill.toLowerCase()))
    );
  }

  async generatePersonalizedLearningPath(profile: UserProfile): Promise<LearningResource[]> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const resources: LearningResource[] = [];
    const educationField = this.analyzeEducationField(profile);
    const userSkills = profile.skills.map(s => s.name.toLowerCase());
    const interests = profile.interests.map(i => i.toLowerCase());
    
    // Base learning resources for all users
    const foundationalResources = this.getFoundationalResources(profile);
    resources.push(...foundationalResources);
    
    // Field-specific learning paths
    if (educationField === 'Commerce' || interests.some(i => ['finance', 'business', 'marketing'].includes(i))) {
      resources.push(...this.getCommerceResources(profile));
    }
    
    if (educationField === 'Science' || interests.some(i => ['healthcare', 'research'].includes(i))) {
      resources.push(...this.getScienceResources(profile));
    }
    
    if (educationField === 'Technology' || interests.some(i => ['technology', 'artificial intelligence', 'data science'].includes(i))) {
      resources.push(...this.getTechnologyResources(profile));
    }
    
    if (educationField === 'Arts' || interests.some(i => ['arts', 'media', 'design'].includes(i))) {
      resources.push(...this.getArtsResources(profile));
    }
    
    // Interest-based specialized courses
    resources.push(...this.getInterestBasedResources(profile));
    
    // Skill gap resources
    const skillGapResources = this.getSkillGapResources(profile);
    resources.push(...skillGapResources);
    
    // Sort by priority and relevance
    return this.prioritizeResources(resources, profile);
  }

  private getFoundationalResources(profile: UserProfile): LearningResource[] {
    return [
      {
        id: 'foundation-1',
        title: 'Communication Skills for Professionals',
        type: 'Course',
        provider: 'Coursera',
        duration: '4 weeks',
        difficulty: 'Beginner',
        priority: 'High',
        url: 'https://coursera.org/communication-skills'
      },
      {
        id: 'foundation-2',
        title: 'Time Management and Productivity',
        type: 'Course',
        provider: 'edX',
        duration: '3 weeks',
        difficulty: 'Beginner',
        priority: 'Medium'
      },
      {
        id: 'foundation-3',
        title: 'Critical Thinking and Problem Solving',
        type: 'Course',
        provider: 'Udemy',
        duration: '6 weeks',
        difficulty: 'Intermediate',
        priority: 'High'
      }
    ];
  }

  private getCommerceResources(profile: UserProfile): LearningResource[] {
    const resources: LearningResource[] = [
      {
        id: 'commerce-1',
        title: 'Financial Accounting Fundamentals',
        type: 'Course',
        provider: 'Coursera',
        duration: '8 weeks',
        difficulty: 'Beginner',
        priority: 'High',
        url: 'https://coursera.org/financial-accounting'
      },
      {
        id: 'commerce-2',
        title: 'Digital Marketing Specialization',
        type: 'Certification',
        provider: 'Google',
        duration: '6 months',
        difficulty: 'Intermediate',
        priority: 'High',
        url: 'https://grow.google/certificates/digital-marketing/'
      },
      {
        id: 'commerce-3',
        title: 'Business Analytics with Excel',
        type: 'Course',
        provider: 'edX',
        duration: '10 weeks',
        difficulty: 'Intermediate',
        priority: 'Medium'
      },
      {
        id: 'commerce-4',
        title: 'CA Foundation Preparation',
        type: 'Course',
        provider: 'ICAI',
        duration: '8 months',
        difficulty: 'Advanced',
        priority: 'High'
      },
      {
        id: 'commerce-5',
        title: 'Investment Banking Fundamentals',
        type: 'Course',
        provider: 'Coursera',
        duration: '12 weeks',
        difficulty: 'Advanced',
        priority: 'Medium'
      }
    ];

    // Add MBA preparation if graduate level
    if (profile.education === 'Graduate' || profile.education === 'Postgraduate') {
      resources.push({
        id: 'commerce-6',
        title: 'MBA Entrance Exam Preparation',
        type: 'Course',
        provider: 'Unacademy',
        duration: '12 months',
        difficulty: 'Advanced',
        priority: 'High'
      });
    }

    return resources;
  }

  private getScienceResources(profile: UserProfile): LearningResource[] {
    const resources: LearningResource[] = [
      {
        id: 'science-1',
        title: 'Introduction to Biostatistics',
        type: 'Course',
        provider: 'Coursera',
        duration: '6 weeks',
        difficulty: 'Intermediate',
        priority: 'Medium'
      },
      {
        id: 'science-2',
        title: 'Research Methodology in Sciences',
        type: 'Course',
        provider: 'edX',
        duration: '8 weeks',
        difficulty: 'Intermediate',
        priority: 'High'
      },
      {
        id: 'science-3',
        title: 'Medical Terminology',
        type: 'Course',
        provider: 'Coursera',
        duration: '4 weeks',
        difficulty: 'Beginner',
        priority: 'Medium'
      }
    ];

    // Add NEET preparation for medical aspirants
    if (profile.interests.some(i => i.toLowerCase().includes('healthcare'))) {
      resources.push({
        id: 'science-4',
        title: 'NEET Preparation Course',
        type: 'Course',
        provider: 'Vedantu',
        duration: '12 months',
        difficulty: 'Advanced',
        priority: 'High'
      });
    }

    // Add engineering resources
    if (profile.interests.some(i => ['technology', 'engineering'].includes(i.toLowerCase()))) {
      resources.push({
        id: 'science-5',
        title: 'JEE Main & Advanced Preparation',
        type: 'Course',
        provider: 'Unacademy',
        duration: '12 months',
        difficulty: 'Advanced',
        priority: 'High'
      });
    }

    return resources;
  }

  private getTechnologyResources(profile: UserProfile): LearningResource[] {
    const resources: LearningResource[] = [
      {
        id: 'tech-1',
        title: 'Complete Web Development Bootcamp',
        type: 'Course',
        provider: 'Udemy',
        duration: '6 months',
        difficulty: 'Beginner',
        priority: 'High',
        url: 'https://udemy.com/web-development-bootcamp'
      },
      {
        id: 'tech-2',
        title: 'Python for Data Science',
        type: 'Course',
        provider: 'Coursera',
        duration: '4 months',
        difficulty: 'Intermediate',
        priority: 'High'
      },
      {
        id: 'tech-3',
        title: 'AWS Cloud Practitioner',
        type: 'Certification',
        provider: 'Amazon',
        duration: '2 months',
        difficulty: 'Beginner',
        priority: 'High'
      },
      {
        id: 'tech-4',
        title: 'Machine Learning Specialization',
        type: 'Certification',
        provider: 'Coursera',
        duration: '5 months',
        difficulty: 'Advanced',
        priority: 'Medium'
      },
      {
        id: 'tech-5',
        title: 'Full Stack JavaScript Development',
        type: 'Course',
        provider: 'freeCodeCamp',
        duration: '8 months',
        difficulty: 'Intermediate',
        priority: 'High'
      },
      {
        id: 'tech-6',
        title: 'Cybersecurity Fundamentals',
        type: 'Course',
        provider: 'Coursera',
        duration: '3 months',
        difficulty: 'Intermediate',
        priority: 'Medium'
      },
      {
        id: 'tech-7',
        title: 'Build a Portfolio Website',
        type: 'Project',
        provider: 'Self-guided',
        duration: '2 weeks',
        difficulty: 'Beginner',
        priority: 'High'
      }
    ];

    // Add advanced courses based on existing skills
    const userSkills = profile.skills.map(s => s.name.toLowerCase());
    if (userSkills.some(skill => ['javascript', 'react', 'node.js'].includes(skill))) {
      resources.push({
        id: 'tech-8',
        title: 'Advanced React Patterns',
        type: 'Course',
        provider: 'Frontend Masters',
        duration: '6 weeks',
        difficulty: 'Advanced',
        priority: 'Medium'
      });
    }

    return resources;
  }

  private getArtsResources(profile: UserProfile): LearningResource[] {
    return [
      {
        id: 'arts-1',
        title: 'Graphic Design Fundamentals',
        type: 'Course',
        provider: 'Coursera',
        duration: '4 weeks',
        difficulty: 'Beginner',
        priority: 'High'
      },
      {
        id: 'arts-2',
        title: 'Content Writing Masterclass',
        type: 'Course',
        provider: 'Udemy',
        duration: '6 weeks',
        difficulty: 'Intermediate',
        priority: 'High'
      },
      {
        id: 'arts-3',
        title: 'UI/UX Design Specialization',
        type: 'Certification',
        provider: 'Google',
        duration: '6 months',
        difficulty: 'Intermediate',
        priority: 'High'
      },
      {
        id: 'arts-4',
        title: 'Digital Photography Course',
        type: 'Course',
        provider: 'CreativeLive',
        duration: '8 weeks',
        difficulty: 'Beginner',
        priority: 'Medium'
      },
      {
        id: 'arts-5',
        title: 'Social Media Marketing',
        type: 'Course',
        provider: 'HubSpot',
        duration: '4 weeks',
        difficulty: 'Beginner',
        priority: 'High'
      },
      {
        id: 'arts-6',
        title: 'Adobe Creative Suite Mastery',
        type: 'Course',
        provider: 'Adobe',
        duration: '3 months',
        difficulty: 'Intermediate',
        priority: 'Medium'
      }
    ];
  }

  private getInterestBasedResources(profile: UserProfile): LearningResource[] {
    const resources: LearningResource[] = [];
    
    profile.interests.forEach(interest => {
      switch (interest.toLowerCase()) {
        case 'artificial intelligence':
          resources.push({
            id: `interest-ai-${Date.now()}`,
            title: 'AI for Everyone',
            type: 'Course',
            provider: 'Coursera',
            duration: '4 weeks',
            difficulty: 'Beginner',
            priority: 'High'
          });
          break;
        case 'data science':
          resources.push({
            id: `interest-ds-${Date.now()}`,
            title: 'Data Science Professional Certificate',
            type: 'Certification',
            provider: 'IBM',
            duration: '6 months',
            difficulty: 'Intermediate',
            priority: 'High'
          });
          break;
        case 'entrepreneurship':
          resources.push({
            id: `interest-ent-${Date.now()}`,
            title: 'Entrepreneurship Specialization',
            type: 'Certification',
            provider: 'Wharton',
            duration: '4 months',
            difficulty: 'Intermediate',
            priority: 'Medium'
          });
          break;
        case 'environment':
          resources.push({
            id: `interest-env-${Date.now()}`,
            title: 'Environmental Science and Sustainability',
            type: 'Course',
            provider: 'edX',
            duration: '8 weeks',
            difficulty: 'Intermediate',
            priority: 'Medium'
          });
          break;
      }
    });
    
    return resources;
  }

  private getSkillGapResources(profile: UserProfile): LearningResource[] {
    const resources: LearningResource[] = [];
    const userSkills = profile.skills.map(s => s.name.toLowerCase());
    
    // Essential skills everyone should have
    const essentialSkills = ['communication', 'leadership', 'problem solving', 'teamwork'];
    
    essentialSkills.forEach(skill => {
      if (!userSkills.some(userSkill => userSkill.includes(skill))) {
        resources.push({
          id: `skill-gap-${skill}`,
          title: `Develop ${skill.charAt(0).toUpperCase() + skill.slice(1)} Skills`,
          type: 'Course',
          provider: 'LinkedIn Learning',
          duration: '3 weeks',
          difficulty: 'Beginner',
          priority: 'Medium'
        });
      }
    });
    
    return resources;
  }

  private prioritizeResources(resources: LearningResource[], profile: UserProfile): LearningResource[] {
    // Remove duplicates
    const uniqueResources = resources.filter((resource, index, self) => 
      index === self.findIndex(r => r.title === resource.title)
    );
    
    // Sort by priority and relevance
    return uniqueResources.sort((a, b) => {
      const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
      const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
      
      // First sort by priority
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      
      // Then by difficulty (easier first for beginners)
      if (profile.education === '12th Grade') {
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      }
      
      return 0;
    });
  }

  async generateLearningPath(skillsGap: string[]): Promise<LearningResource[]> {
    const resources: LearningResource[] = [];
    
    skillsGap.forEach((skill, index) => {
      resources.push({
        id: `resource-${index}`,
        title: `Master ${skill}`,
        type: 'Course',
        provider: 'Coursera',
        duration: '2-3 months',
        difficulty: 'Intermediate',
        priority: index < 2 ? 'High' : 'Medium'
      });
    });

    return resources;
  }
}

export const aiService = new AIService();