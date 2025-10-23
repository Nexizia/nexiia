# VirtuFutura 🌟

**An AI-Powered Philosophical Assistant for Personal Growth**

VirtuFutura is a comprehensive web application that helps users achieve "the good life" through the discovery and practical application of philosophy in their daily lives.

## 🎯 Vision

VirtuFutura addresses contemporary challenges (social tensions, cultural disconnection, modern loneliness) by providing individuals with a tool to:

- Better understand the world through philosophy
- Understand their emotions through universal patterns
- Achieve self-mastery and a fulfilling life
- Connect with a community of awakened individuals

## 🏗️ Technology Stack

### Frontend
- **Framework:** React 18+ with TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Routing:** React Router v6
- **UI Components:** shadcn/ui
- **Build Tool:** Vite
- **Icons:** Lucide React
- **Animations:** Framer Motion

### Backend
- **Runtime:** Node.js with Express.js
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT + bcrypt
- **AI Integration:** Anthropic Claude API
- **Real-time:** Socket.io

### Testing & Quality
- **Testing:** Vitest + React Testing Library
- **Linting:** ESLint + Prettier
- **Validation:** Zod

## 📐 Project Structure

```
virtufutura/
├── client/                  # Frontend React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Main pages
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API calls
│   │   ├── store/           # State management
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utilities
│   └── public/
├── server/                  # Backend Node.js application
│   ├── src/
│   │   ├── controllers/     # Business logic
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Middlewares
│   │   ├── services/        # Services (AI, email, etc.)
│   │   └── utils/           # Utilities
│   └── prisma/
│       └── schema.prisma    # Database schema
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nexiia
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Setup database**
   ```bash
   # Create .env file with your database URL
   echo "DATABASE_URL=postgresql://user:password@localhost:5432/virtufutura" > .env
   echo "JWT_SECRET=your-secret-key" >> .env
   echo "ANTHROPIC_API_KEY=your-anthropic-api-key" >> .env

   # Run migrations
   npx prisma migrate dev
   npx prisma generate
   ```

4. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

5. **Start development servers**
   ```bash
   # Terminal 1 - Backend
   cd server
   npm run dev

   # Terminal 2 - Frontend
   cd client
   npm run dev
   ```

## 📱 Key Features

### Core Features (MVP)
- ✅ User authentication and onboarding
- ✅ Philosophical alignment assessment
- ✅ Personalized learning paths
- ✅ AI philosophical assistant (Claude integration)
- ✅ Progress tracking dashboard
- ✅ Reflection journal

### Community Features
- 👥 User connections and messaging
- 📝 Content sharing (posts, articles)
- 💬 Discussion forums
- 📚 Study groups
- 🎯 Community challenges
- 🌍 International exchanges
- 👨‍🏫 Mentorship system

### Tools & Resources
- 📖 Reflection journal
- 💭 Quote library
- 🧘 Meditation guides
- 🎨 Creativity challenges
- 📊 Habit tracking
- 📚 Reading recommendations

## 🎨 Design Principles

1. **Elegant Minimalism:** Clean interface, content-focused
2. **Accessibility:** High contrast, keyboard navigation, ARIA labels
3. **Responsive:** Mobile-first approach
4. **Subtle Animations:** Smooth transitions, no distractions
5. **Calming Color Palette:**
   - Primary: Deep Blue (#1e3a8a) - wisdom, depth
   - Secondary: Gold/Amber (#f59e0b) - illumination, awakening
   - Accent: Sage Green (#10b981) - growth, nature
   - Neutral: Warm grays

## 📊 Development Roadmap

### Phase 1: MVP (4-6 weeks)
- [x] Project setup & architecture
- [ ] Authentication & onboarding
- [ ] Philosophical assessment
- [ ] Learning paths (1-2 complete)
- [ ] Basic AI assistant
- [ ] Progress dashboard
- [ ] User profile

### Phase 2: Community (4 weeks)
- [ ] Community feed
- [ ] Discussion forums
- [ ] Private messaging
- [ ] Connection system

### Phase 3: Expansion (4 weeks)
- [ ] Study groups
- [ ] Community challenges
- [ ] Advanced tools (journal, tracker)
- [ ] More philosophical paths

### Phase 4: Polish & Scale
- [ ] Performance optimizations
- [ ] Comprehensive testing
- [ ] Advanced accessibility
- [ ] Analytics
- [ ] Production deployment

## 🧪 Philosophical Approaches

VirtuFutura integrates wisdom from various philosophical traditions:

1. **Stoicism** (Marcus Aurelius, Seneca, Epictetus)
2. **Existentialism** (Sartre, Camus, Nietzsche)
3. **Epicureanism** (Epicurus)
4. **Buddhism** (Eastern wisdom)
5. **Humanism** (Renaissance, Enlightenment)
6. **Pragmatism** (Dewey, James)

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📄 License

This project is licensed under the MIT License.

## 🌟 Vision Statement

VirtuFutura is not just an app—it's a companion for those seeking to live a better life through applied philosophical wisdom. We believe that philosophy is not just an academic pursuit but a practical tool for navigating modern life's complexities and achieving genuine fulfillment.

**Let's build a community of thoughtful, awakened individuals together.**

---

Built with ❤️ using Claude AI
