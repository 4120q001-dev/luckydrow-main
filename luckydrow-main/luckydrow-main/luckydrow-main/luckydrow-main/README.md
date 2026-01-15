# 🍀 Lucky Draw & Team Building Tool

A modern, AI-powered toolkit for HR professionals and team leads. Features participant management, lucky draw prize allocation, and AI-driven intelligent team grouping.

<div align="center">
<!-- Place a banner image here if available, currently using placeholder or remove if none -->
</div>

## ✨ Features

- **📋 List Management**: Easily add, edit, or import participant lists.
- **🎁 Lucky Draw**: Randomly select winners for prizes with exciting animations.
- **🤖 AI Grouping**: Uses Google Gemini AI to generate creative team names and group participants intelligently.
- **⚡ Modern UI**: Built with React, Tailwind CSS, and Vite for a fast and beautiful experience.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- A [Google Gemini API Key](https://aistudio.google.com/)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/luckydrow.git
    cd luckydrow
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory and add your API Key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run Locally**
    ```bash
    npm run dev
    ```
    Open `http://localhost:3000` in your browser.

## 📦 Deployment

This project is configured to deploy automatically to **GitHub Pages** using GitHub Actions.

1.  Go to your repository **Settings** > **Pages**.
2.  Under **Build and deployment**, select **GitHub Actions** as the source.
3.  Go to **Settings** > **Secrets and variables** > **Actions**.
4.  Add a New Repository Secret:
    - Name: `GEMINI_API_KEY`
    - Value: `your_actual_api_key_string`
5.  Push your code to the `main` branch. The action will run and deploy your site.

## 🛠️ Built With

- **[Vite](https://vitejs.dev/)** - Next Generation Frontend Tooling
- **[React](https://react.dev/)** - The library for web and native user interfaces
- **[Tailwind CSS](https://tailwindcss.com/)** - Rapidly build modern websites without ever leaving your HTML
- **[Google AI SDK](https://ai.google.dev/)** - For Gemini integration

## 📄 License

MIT
