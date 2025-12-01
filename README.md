# Values Compass

An interactive web app that guides users to discover their core values through reflective prompts and AI synthesis.

## Features

- **Guided Reflection Flow**: 10-step journey through meaningful questions
- **AI-Powered Synthesis**: Uses OpenAI GPT-4o to create personalized value statements
- **Privacy-First**: All data stored locally in browser (localStorage)
- **Beautiful UI**: Warm, calming design with smooth animations
- **Mobile-Friendly**: Responsive design works on all devices

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand with persistence
- **AI**: OpenAI API (GPT-4o)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone git@github.com:iledzka/values-compass.git
cd values-compass
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=sk-...
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
values-compass/
├── app/                      # Next.js app router pages
│   ├── reflect/             # Reflection flow pages
│   ├── themes/              # Theme selection
│   ├── deepen/              # Theme deepening
│   ├── synthesis/           # AI processing
│   ├── compass/             # Results page
│   └── api/synthesize/      # AI API endpoint
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── layout/              # Layout components
│   └── compass/             # Compass-specific components
├── lib/
│   ├── store.ts             # Zustand state management
│   └── ai/                  # AI integration
│       ├── prompts.ts       # AI prompts
│       ├── openai.ts        # OpenAI client
│       └── safety.ts        # Safety checks
└── types/                   # TypeScript types
```

## User Flow

1. **Start**: Introduction and safety disclaimer
2. **Proud Moment**: Reflective story about pride
3. **Quiet Good Moment**: Reflective story about contentment
4. **Extract Meaning**: Select themes from stories
5. **Feelings**: Choose work and life feelings
6. **Non-Negotiables**: Define personal needs
7. **Themes**: Select 4-6 value themes
8. **Deepen**: Answer questions for each theme
9. **Synthesis**: AI creates personalized values
10. **Compass**: View and export results

## AI Integration

The app uses OpenAI's GPT-4o to synthesize user reflections into personalized value statements. The AI:

- Reflects user's own words and phrases
- Avoids clinical or diagnostic language
- Creates warm, affirming statements
- Generates guiding questions and red flags

See `lib/ai/prompts.ts` for the full system prompt.

## Deployment

Deploy to Vercel:

```bash
npm run build
vercel deploy
```

Set environment variables in Vercel dashboard:
- `OPENAI_API_KEY`

## License

MIT

## Contributing

Contributions welcome! Please open an issue or PR.
