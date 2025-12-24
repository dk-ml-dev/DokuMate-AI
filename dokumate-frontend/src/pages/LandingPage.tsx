import Navbar from "../components/layout/Navbar";
import UploadSection from "../components/landing/UploadSection";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center">
        <UploadSection />
      </main>
      <footer className="py-6 text-center text-xs md:text-sm text-gray-500 dark:text-white/40">
  © 2025 DokuMate AI — Made with ❤️ by Deepu Kushwaha.
</footer>

    </div>
  );
}
