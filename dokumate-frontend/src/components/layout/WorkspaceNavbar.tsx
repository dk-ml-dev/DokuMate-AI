import { useTheme } from "../layout/ThemeProvider";

export default function WorkspaceNavbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2 font-semibold">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-400 flex items-center justify-center text-black">
            D
          </div>
          <span className="text-sm sm:text-base">DokuMate Ai</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="h-9 w-9 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}
