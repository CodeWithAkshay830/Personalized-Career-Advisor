# CareerAI - AI-Powered Career Guidance Platform

🚀 **An intelligent career guidance platform specifically designed for Indian students, powered by advanced AI algorithms to provide personalized career recommendations, skills assessments, and learning paths.**

![CareerAI Banner](https://via.placeholder.com/800x200/4F46E5/FFFFFF?text=CareerAI+-+Your+Personalized+Career+Navigator)

## ✨ Features

- 🎯 **AI-Powered Career Matching** - Get personalized career recommendations based on your profile
- 📚 **Field-Specific Guidance** - Tailored advice for Commerce, Science, Arts, and Technology streams
- 🧠 **Skills Assessment** - Comprehensive evaluation of your current skills and growth areas
- 📈 **Market Trends Analysis** - Stay updated with the latest job market trends in India
- 🛤️ **Personalized Learning Paths** - Curated courses and resources based on your goals
- 💼 **Indian Job Market Focus** - Salary ranges in LPA, Indian companies, and local opportunities
- 🎨 **Beautiful UI/UX** - Modern, responsive design with smooth animations

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (configured)
- **Deployment**: Ready for Vercel/Netlify

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 16.0 or higher)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning the repository)

### Installing Node.js and npm

#### Windows:
1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS version
3. Run the installer and follow the setup wizard
4. Verify installation by opening Command Prompt and running:
   ```bash
   node --version
   npm --version
   ```

#### macOS:
```bash
# Using Homebrew (recommended)
brew install node

# Or download from nodejs.org
```

#### Linux (Ubuntu/Debian):
```bash
# Update package index
sudo apt update

# Install Node.js and npm
sudo apt install nodejs npm

# Verify installation
node --version
npm --version
```

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/careerai.git
cd careerai
```

### 2. Install Dependencies

```bash
npm install
```

This will install all the required packages including:
- React and React DOM
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (for icons)
- Supabase client
- And all development dependencies

### 3. Start the Development Server

```bash
npm run dev
```

The application will start and be available at:
```
http://localhost:5173
```

### 4. Open in Browser

Open your web browser and navigate to `http://localhost:5173` to see the application running.

## 📁 Project Structure

```
careerai/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── Auth.tsx      # Authentication component
│   │   ├── Dashboard.tsx # Main dashboard
│   │   ├── Landing.tsx   # Landing page
│   │   ├── Onboarding.tsx # User onboarding flow
│   │   ├── Profile.tsx   # User profile management
│   │   ├── CareerExplorer.tsx # Career exploration
│   │   ├── SkillsAssessment.tsx # Skills testing
│   │   └── LearningPath.tsx # Personalized learning
│   ├── services/         # API and business logic
│   │   └── aiService.ts  # AI recommendation engine
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts     # Main type definitions
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # App entry point
│   └── index.css        # Global styles
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── README.md           # This file
```

## 🎮 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint for code quality
npm run lint
```

## 🔧 Configuration

### Environment Variables (Optional)

Create a `.env` file in the root directory for any environment-specific configurations:

```env
# Supabase Configuration (if using backend)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Other API keys
VITE_API_KEY=your_api_key
```

### Tailwind CSS

The project uses Tailwind CSS for styling. Configuration can be found in `tailwind.config.js`.

## 🌟 Key Features Walkthrough

### 1. **Landing Page**
- Beautiful animated background with floating particles
- Feature showcase and statistics
- Call-to-action buttons

### 2. **Authentication**
- Dual-mode login/signup
- Glassmorphism design
- Form validation

### 3. **Onboarding Process**
- 6-step progressive profiling
- Mandatory field validation
- Real-time progress tracking

### 4. **AI-Powered Dashboard**
- Personalized career recommendations
- Market trends visualization
- Quick action buttons

### 5. **Career Explorer**
- Detailed career information
- Skills gap analysis
- Learning path preview

### 6. **Skills Assessment**
- Timed multiple-choice questions
- Category-wise scoring
- Personalized recommendations

### 7. **Learning Path**
- Profile-based course recommendations
- Progress tracking
- Real course provider links

## 🎯 Career Tracks Supported

- **Commerce**: CA, Banking, MBA, Digital Marketing
- **Science**: Medical, Engineering, Research, Pharmacy
- **Technology**: Software Development, Data Science, AI, Cybersecurity
- **Arts**: Design, Content Creation, Psychology, Teaching

## 🔍 Troubleshooting

### Common Issues:

1. **Port already in use**:
   ```bash
   # Kill process on port 5173
   npx kill-port 5173
   # Or use a different port
   npm run dev -- --port 3000
   ```

2. **Node modules issues**:
   ```bash
   # Clear npm cache and reinstall
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript errors**:
   ```bash
   # Check TypeScript configuration
   npx tsc --noEmit
   ```

## 🚀 Deployment

### Deploy to Vercel:
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with default settings

### Deploy to Netlify:
1. Build the project: `npm run build`
2. Upload the `dist` folder to [Netlify](https://netlify.com)

### Build for Production:
```bash
npm run build
```
This creates a `dist` folder with optimized production files.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icons
- **Vite** for the lightning-fast build tool
- **Indian Education System** for inspiring this project

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/careerai/issues) page
2. Create a new issue with detailed information
3. Join our community discussions

## 🌟 Star the Project

If you find this project helpful, please consider giving it a star ⭐ on GitHub!

---

**Made with ❤️ for Indian students by the Nexus AI team**

*Empowering the next generation of professionals with AI-driven career guidance*