import { useState ,useEffect } from "react";
import { X, Play } from "lucide-react";


const VideoLink = "https://www.youtube.com/embed/KR5fWm6JBds?si=6lXxdyeQLLpiOGkY&autoplay=1&mute=1";
export default function YTVideoGoogleAds() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isDesktopOpen, setIsDesktopOpen] = useState(true);
  const [isDesktopModalOpen, setIsDesktopModalOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Desktop: Always Visible Video Player or Play Button */}
      {!isMobile && (
        <>
          {isDesktopOpen ? (
            <div className="fixed bottom-6 left-6 z-40 w-80 shadow-2xl overflow-hidden bg-black">
              <button
                onClick={() => setIsDesktopOpen(false)}
                className="absolute top-2 right-2 z-10 bg-[#f31524] hover:bg-red-700 text-white rounded-full p-1.5 transition-colors"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
              <div 
                className="relative w-full pt-[56.25%] group cursor-pointer"
              >
                <iframe
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  src={VideoLink}
                  title="YouTube video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                {/* Overlay with Play Button */}
                <button
                  onClick={() => setIsDesktopModalOpen(true)}
                  className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/0 hover:bg-black/20 transition-all duration-300 group"
                  aria-label="Expand video"
                >
                  <div className="bg-[#f31524]/80 hover:bg-[#f31524] p-3 rounded-full transition-all duration-300 transform group-hover:scale-110">
                    <Play className="w-5 h-5 fill-white text-white" />
                  </div>
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsDesktopOpen(true)}
              className="fixed bottom-6 left-6 z-40 bg-[#f31524] hover:bg-red-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 flex items-center justify-center"
              aria-label="Open YouTube video"
            >
              <Play className="w-6 h-6 fill-current" />
            </button>
          )}
        </>
      )}

      {/* Desktop: Video Modal */}
      {!isMobile && isDesktopModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsDesktopModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-black overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsDesktopModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-[#f31524] hover:bg-red-700 text-white rounded-full p-2 transition-colors"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={VideoLink}
                title="YouTube video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile: Floating Play Button */}
      {isMobile && !isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 z-40 bg-[#f31524] hover:bg-red-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 flex items-center justify-center"
          aria-label="Open YouTube video"
        >
          <Play className="w-6 h-6 fill-current" />
        </button>
      )}

      {/* Mobile: Video Modal */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl bg-black  overflow-hidden shadow-2xl "
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-10 bg-[#f31524] hover:bg-red-700 text-white rounded-full p-2 transition-colors"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={VideoLink}
                title="YouTube video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
