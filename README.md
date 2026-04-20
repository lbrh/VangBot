# Vangbots (August 2023 Rewrite)

> [!NOTE]
> **Context**: This project was built during my high school years (2023). While it might not be the most sophisticated codebase compared to my current work, it serves as a testament to my early coding journey and proof of my ability to build complex logic and integrations from scratch, entirely without AI assistance. The only part that has been edited since August of 2023 is removal of API keys (since little liam didn't know what an ENV file was let alone pushing to github)

A feature-rich Discord bot built with **Discord.js v14**. This project showcases a modular command and event handling system, integrating various APIs for AI-powered interactions, utility, and entertainment.

## 🚀 Features

- **🤖 AI Integration**: Integrated with OpenAI for advanced text generation and image creation (`-v text`, `-v image`).
- **🛡️ Moderation**: Comprehensive tools for server management (ban, kick, mute, warn, purge).
- **🎮 Fun & Games**: Interactive commands like 8ball, marry, ship, and various animal image generators (cat, dog, bird).
- **🛠️ Utility**: Tools for user info, avatars, server ping, and custom help menus.
- **📁 Modular Architecture**: Uses a robust handler system for easy expansion of commands and discord events.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Library**: Discord.js v14
- **APIs**: OpenAI (GPT-3 & DALL-E)
- **Utilities**: mathjs, images-scraper, dotenv

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/vangbots.git
   cd vangbots
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your credentials (see `.env.example` for details):
   ```env
   DISCORD_TOKEN=your_token_here
   OPENAI_API_KEY=your_api_key_here
   OWNER_ID=your_discord_id
   PREFIX=-v
   ```

4. **Run the bot**:
   ```bash
   node main.js
   ```
