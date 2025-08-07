# 🕒 Project Timer V2 (Tauri Edition)

A lightweight desktop stopwatch and timer app with glassmorphic UI, built using **Tauri**, **React**, and **Tailwind CSS**. Runs fast, looks beautiful, and stays out of your way.

## 🚀 Features

- ⏱️ Stopwatch & Timer modes  
- 🎹 Keyboard shortcuts:  
  - `Enter` to Start/Pause  
  - `Space` to Lap  
  - `Esc` to Reset  
- 🪟 Transparent + frameless window  
- 📌 Always-on-top option  
- 🖱️ Drag-to-move (custom title bar)
- ⚡ Fast build with Tauri (8–10 MB app size)

---

## 🧑‍💻 Tech Stack

- [Tauri](https://tauri.app/)
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Bun](https://bun.sh/) *(optional – npm also works)*

---

## 📦 Setup & Development

You can use either **Bun** or **npm** to install dependencies and run the app.

### 🧵 Option 1: Using Bun

```bash
# Install Bun (if not installed)
curl -fsSL https://bun.sh/install | bash

# Install dependencies
bun install

# Start development mode
bun run tauri dev
```
### 🧶 Option 2: Using npm
```bash


# Install dependencies
npm install

# Start development mode
npm run tauri dev

```
🔨 Build the App
```bash

# With Bun
bun run tauri build

# With npm
npm run tauri build

The final installer will be in:
src-tauri/target/release/bundle/
