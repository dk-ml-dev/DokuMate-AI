import { useSearchParams } from "react-router-dom";
import WorkspaceNavbar from "../components/layout/WorkspaceNavbar";
import PdfViewerPanel from "../components/workspace/PdfViewerPanel";
import RightPanel from "../components/workspace/RightPanel";
import MobileTabs from "../components/workspace/MobileTabs";
import Footer from "../components/layout/Footer";

export default function WorkspacePage() {
  const [params] = useSearchParams();
  const pdfId = params.get("pdf_id");

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
      <WorkspaceNavbar />

      <main className="flex-1 flex overflow-hidden">
        {/* Desktop */}
        <div className="hidden md:flex flex-1">
          <div className="w-1/2 border-r border-black/10 dark:border-white/10">
            {pdfId ? (
              <PdfViewerPanel pdfId={pdfId} />
            ) : (
              <div className="h-full flex items-center justify-center text-sm opacity-60">
                Upload a PDF to preview
              </div>
            )}
          </div>

          <div className="w-1/2">
            <RightPanel pdfId={pdfId ?? ""} />
          </div>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden flex-1 overflow-hidden">
          <MobileTabs pdfId={pdfId ?? ""} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
