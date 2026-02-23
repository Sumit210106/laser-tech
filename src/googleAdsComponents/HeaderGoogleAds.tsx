import { Phone, Clock , Award } from "lucide-react";

const LOGO_URL =
  "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/logo-nav.png";

export default function Navbar() {
  return (
    <header className="w-full font-sans">

      {/* Top Red Strip — Info Pointers */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-end gap-x-0 gap-y-1">
          <div className="flex flex-wrap items-center divide-x divide-red-400 w-full sm:w-auto justify-center sm:justify-end">

            <div className="flex items-center gap-2 px-4 py-0.5 text-xs sm:text-sm text-white">
              <Award className="w-3.5 h-3.5 flex-shrink-0" />
              <span>ISO Certification</span>
            </div>

            <a
              href="tel:9004005151"
              className="flex items-center gap-2 px-4 py-0.5 text-xs sm:text-sm text-white hover:text-black transition-colors"
            >
              <Phone className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Toll Free: 9004005151</span>
            </a>

            <div className="flex items-center gap-2 px-4 py-0.5 text-xs sm:text-sm text-white">
              <Clock className="w-3.5 h-3.5 flex-shrink-0" />
              <span>24 × 7 Support</span>
            </div>

          </div>
        </div>
      </div>

      {/* Main White Bar — Logo Only */}
      <nav className="bg-white border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 sm:h-18 lg:h-20">
            <a href="#" className="flex items-center flex-shrink-0">
              <img
                src={LOGO_URL}
                alt="Logo"
                className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = "none";
                  const fallback = target.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              {/* Fallback if logo image fails to load */}
              <div
                className="hidden items-center justify-center w-10 h-10 bg-red-600 text-white text-base"
                aria-hidden="true"
              >
                L
              </div>
            </a>
          </div>
        </div>
      </nav>

    </header>
  );
}