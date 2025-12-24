import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="px-6 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-400 flex items-center justify-center text-black">
            D
          </div>
          DokuMate AI
        </div>

        <button
          onClick={toggleTheme}
          className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}
