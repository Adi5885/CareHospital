<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# CodeArena - Online Coding Platform

A modern, interactive coding platform similar to LeetCode and HackerRank, built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🎯 Core Features
- **Interactive Code Editor**: Monaco-based editor with syntax highlighting and multiple language support
- **Problem Browser**: Comprehensive list of coding problems with filtering and search capabilities
- **Test Case Execution**: Run code against test cases with real-time feedback
- **Progress Tracking**: Track your problem-solving progress and achievements
- **Modern UI**: Beautiful, responsive design with smooth animations

### 🚀 Key Components
- **Landing Page**: Hero section with feature highlights and statistics
- **Problem Set**: Browse problems by difficulty, category, and search functionality
- **Code Editor**: Full-featured editor with syntax highlighting, multiple languages, and execution
- **Test Cases**: Comprehensive testing system with input/output validation
- **Results Dashboard**: Detailed execution results with performance metrics

### 🛠 Technical Stack
- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Code Editor**: Monaco Editor (same as VS Code)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Headless UI

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd codearena-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
codearena-platform/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── Navigation.tsx     # Main navigation
│   ├── HeroSection.tsx    # Landing page hero
│   ├── ProblemSet.tsx     # Problem browser
│   └── CodeEditor.tsx     # Interactive code editor
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## Usage

### Browsing Problems
1. Navigate to the "Problems" tab
2. Use the search bar to find specific problems
3. Filter by difficulty (Easy, Medium, Hard) or category
4. Click "Solve" on any problem to open the code editor

### Using the Code Editor
1. Select your preferred programming language
2. Write your solution in the editor
3. Click "Run Code" to test against sample test cases
4. Click "Submit" to submit your solution
5. View execution results and performance metrics

### Features in Action
- **Real-time Code Execution**: Test your code instantly
- **Multiple Languages**: Support for TypeScript, JavaScript, Python, Java, C++
- **Test Case Management**: View and run test cases
- **Performance Metrics**: Track execution time and memory usage
- **Responsive Design**: Works seamlessly on desktop and mobile

## Customization

### Adding New Problems
Edit the `mockProblems` array in `components/ProblemSet.tsx`:

```typescript
const mockProblems: Problem[] = [
  {
    id: 1,
    title: 'Your Problem Title',
    difficulty: 'Easy', // 'Easy' | 'Medium' | 'Hard'
    category: 'Array',
    description: 'Problem description...',
    successRate: 45.2,
    isCompleted: false
  }
]
```

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `app/globals.css` for global styles
- Component-specific styles are in their respective files

### Adding Languages
Update the `languages` array in `components/CodeEditor.tsx`:

```typescript
const languages = [
  { id: 'your-language', name: 'Your Language' }
]
```

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## Future Enhancements

### Planned Features
- **User Authentication**: Sign up, login, and profile management
- **Database Integration**: Store problems, submissions, and user data
- **Contest System**: Timed competitions with leaderboards
- **Discussion Forum**: Community discussions for each problem
- **Advanced Analytics**: Detailed progress tracking and insights
- **Mobile App**: Native mobile application
- **API Integration**: Real code execution with Docker containers

### Technical Improvements
- **Backend API**: Node.js/Express or Python/FastAPI
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js or Supabase Auth
- **Code Execution**: Docker-based sandbox for secure code running
- **Real-time Features**: WebSocket integration for live updates

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Monaco Editor**: For the excellent code editing experience
- **Tailwind CSS**: For the utility-first CSS framework
- **Framer Motion**: For smooth animations
- **Lucide React**: For beautiful icons
- **LeetCode & HackerRank**: For inspiration and feature ideas

---

Built with ❤️ for the coding community
>>>>>>> a3a576edf547ceb3eb5abf110559ff95f94e3e75
