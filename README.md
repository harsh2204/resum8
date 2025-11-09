# Resum8 - AI Resume Parser

An AI-powered resume parser that analyzes your resume PDF and provides:
- **Role Suggestions**: Personalized job role recommendations with match scores
- **Resume Improvements**: Actionable feedback categorized by priority
- **Company Links**: Relevant companies and job postings that match your profile

## Features

- 📄 PDF resume upload with drag-and-drop support
- 🤖 AI-powered analysis using XAI Grok
- 🎯 Role matching with match scores and reasoning
- ✨ Prioritized improvement suggestions
- 🔗 Company and job posting recommendations

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- XAI API key ([Get one here](https://console.x.ai))

### Installation

1. Install dependencies:

```bash
npm install
# or
pnpm install
# or
bun install
```

2. Set up environment variables:

Copy `.env.example` to `.env` and add your XAI API key:

```bash
cp .env.example .env
```

Edit `.env`:
```
XAI_API_KEY=your_xai_api_key_here
```

3. Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Upload your resume PDF by dragging and dropping it or clicking to browse
2. Wait for the AI to analyze your resume
3. Review the personalized recommendations:
   - **Recommended Roles**: See which job titles match your experience
   - **Resume Improvements**: Get specific suggestions to improve your resume
   - **Relevant Companies**: Find companies and job postings that align with your profile

## Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **pdf-parse** - PDF text extraction
- **XAI Grok** - AI analysis

## Project Structure

```
app/
  ├── components/
  │   ├── ResumeUpload.tsx    # PDF upload component
  │   └── ResumeResults.tsx    # Results display component
  ├── api/
  │   ├── parse-pdf/          # PDF parsing endpoint
  │   └── analyze-resume/     # AI analysis endpoint
  ├── page.tsx                 # Main page
  └── layout.tsx               # Root layout
```

## Environment Variables

- `XAI_API_KEY` - Your XAI API key (required)

## License

MIT
