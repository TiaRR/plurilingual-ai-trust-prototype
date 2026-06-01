# Plurilingual AI Trust Prototype

A dynamic Human-Computer Interaction (HCI) research instrument built to investigate how cultural framing and tone modulation impact human-AI trust.

![Plurilingual AI Trust Prototype](https://via.placeholder.com/1200x600.png?text=Plurilingual+AI+Trust+Prototype)

## Overview

The **Plurilingual AI Trust Prototype** is a chat-based web application that dynamically adjusts its conversational style, formality, and cultural framing based on user selection. Instead of a standard, monotonic AI response, this tool acts as a testing ground for how users perceive and trust AI models that adopt specific cultural personas.

This project bridges qualitative cultural theory and quantitative UX research, making it a critical tool for understanding localization, instructional design, and global user experience.

## Core Features

- **Dynamic Cultural Personas**: Seamlessly switch between distinct conversational styles:
  - 🇺🇸 **US English (Direct)**: Clear, professional, and action-oriented.
  - 🇯🇵 **Japanese (High-Context)**: Polite, indirect, harmony-focused, and highly contextual.
  - 🇹🇼 **Taiwanese Mandarin (Warm)**: Friendly, enthusiastic, and community-oriented.
- **Real-Time Trust Metrics**: A built-in, 5-star evaluation system on every AI response, allowing researchers to collect immediate quantitative data on user comfort and trust.
- **Premium Glassmorphism UI**: A visually stunning, modern interface featuring animated mesh gradients and frosted glass panels to reduce cognitive load during testing.
- **Gemini 2.5 Integration**: Leverages the power of Google's Gemini Flash model to accurately simulate nuanced cultural communication styles.

## Technology Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Styling**: Vanilla CSS Variables, Glassmorphism UI, CSS Animations
- **Backend API**: Next.js Route Handlers
- **AI / LLM**: Google Gemini API (gemini-2.5-flash)

## Getting Started

### Prerequisites

You will need [Node.js](https://nodejs.org/) installed and a free API key from [Google AI Studio](https://aistudio.google.com/).

### Installation

1. **Clone the repository** (or download the project folder).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up your environment variables**:
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open the application**: Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Research Applications

This prototype can be used in A/B testing or qualitative user interviews to determine:
1. Do users inherently trust an AI more if it mimics their native cultural communication style?
2. Does a "direct" approach (US English) feel rude to users accustomed to "high-context" (Japanese) environments?
3. How does conversational warmth (Taiwanese Mandarin) affect perceived AI competence?

## License

This project is licensed under the MIT License. Feel free to use and adapt this prototype for your own HCI research or portfolio purposes.
