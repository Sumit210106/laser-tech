import { Phone, Clock } from "lucide-react";

const LOGO =
  "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/logo-footer.png";

const ISO_BADGE =
  "https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/gptw.png";

const HeaderGoogleAds = () => {
  return (
    <header className="bg-black border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          {/* Left Section - Logo */}
          <div className="flex-shrink-0">
            <img
              src={LOGO}
              alt="Laser Technologies Logo"
              width="150"
              height="40"
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </div>

          {/* Right Section - Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 lg:gap-8">
            {/* ISO Certification */}
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src={ISO_BADGE}
                alt="ISO Certified"
                width="40"
                height="40"
                className="h-10 w-auto object-contain"
              />
              <div className="hidden sm:flex flex-col">
                <span className="text-xs font-semibold text-gray-400">
                  ISO CERTIFIED
                </span>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block w-px h-10 bg-gray-700"></div>

            {/* Toll Free Number */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Phone className="w-5 h-5 text-[#f31524] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-gray-400">
                  TOLL FREE
                </span>
                <a
                  href="tel:9004005151"
                  className="text-sm sm:text-base font-semibold text-white hover:text-[#f31524] transition-colors duration-200"
                >
                  9004005151
                </a>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block w-px h-10 bg-gray-700"></div>

            {/* 24x7 Support */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Clock className="w-5 h-5 text-[#f31524] flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-gray-400">
                  SUPPORT
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  24 x 7
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderGoogleAds;
