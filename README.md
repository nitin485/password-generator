# 🚀 Vite + React + Tailwind (Vite Plugin) Starter

## ⚡ Quick Start
```bash
npm install
npm run dev
```

---

## 🧠 What this setup uses
- Vite (fast build tool)
- React
- Tailwind CSS (via Vite plugin)

---

## ⚙️ Tailwind Setup (IMPORTANT)

### vite.config.js
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### index.css
```css
@import "tailwindcss";
```

---

## 📁 Folder Structure
```
src/
 ├── components/
 ├── layouts/
 ├── pages/
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

---

## 🧱 How Tailwind Works
- You write classes like: `bg-red-500 p-4`
- Tailwind scans your files
- Generates only used CSS (JIT)

---

## ❗ Rules to Remember
- ❌ Don’t install postcss/autoprefixer in this setup
- ❌ Don’t use @tailwind base/components/utilities
- ✅ Always use @import "tailwindcss";

---

## 🔥 Common Mistakes
- Mixing old + new setup ❌
- Forgetting plugin in vite.config ❌
- Dynamic class names like `bg-${color}` ❌

---

## 🏷️ Change Project Name

### 1. Folder
Rename folder

### 2. package.json
```json
"name": "your-project-name"
```

### 3. index.html
```html
<title>Your Project</title>
```

---

## 💎 Pro Tips
- Use components/ for reusable UI
- Use layouts/ for page structure
- Use pages/ for screens
- Keep code clean & modular

---

## 🚀 Future Upgrades
- Add React Router
- Add API folder (services)
- Add hooks
- Add auth system

---

## 💯 Final Note
This is a modern setup (Vite plugin).
Same Tailwind output as classic method — just cleaner.

Happy coding 🚀
