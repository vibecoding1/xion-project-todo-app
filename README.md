# React Todo App with Tailwind CSS

A beautiful, modern todo application built with React and Tailwind CSS featuring a dark theme with vibrant accents.

## Features

- ✨ **Beautiful Design**: Modern dark theme with gradient accents
- 📱 **Responsive**: Works perfectly on all devices
- 💾 **Persistent Storage**: Todos saved in localStorage
- 🎯 **Filtering**: View All, Active, or Completed todos
- ✏️ **Inline Editing**: Double-click to edit todos
- 📊 **Statistics**: Track total, active, and completed todos
- 🎨 **Smooth Animations**: Fade-in and slide-up effects
- ♿ **Accessible**: Proper ARIA labels and keyboard navigation

## Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Local Storage** - Persistent data storage

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the local development URL.

## Usage

- **Add Todo**: Type in the input field and press Enter or click Add
- **Complete Todo**: Click the circle checkbox
- **Edit Todo**: Double-click on the todo text
- **Delete Todo**: Click the trash icon
- **Filter**: Use the filter buttons to view All, Active, or Completed todos
- **Clear Completed**: Remove all completed todos with one click

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # App header with title
│   ├── TodoForm.jsx        # Input form for adding todos
│   ├── TodoList.jsx        # Container for todo items
│   ├── TodoItem.jsx        # Individual todo component
│   ├── FilterButtons.jsx   # Filter controls
│   └── Stats.jsx           # Statistics display
├── App.jsx                 # Main app component
├── main.jsx               # React entry point
└── index.css              # Tailwind imports and custom styles
```

## Customization

The app uses a custom color palette defined in `tailwind.config.js`:
- Primary: Purple (#9E7FFF)
- Secondary: Blue (#38bdf8)
- Accent: Pink (#f472b6)
- Background: Dark gray (#171717)

You can easily customize these colors to match your brand or preferences.

## License

MIT License - feel free to use this project for personal or commercial purposes.