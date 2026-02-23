import { CheckCircle2 } from "lucide-react";

interface WhyChooseUsProps {
  onOpenForm: () => void;
}

const Section = ({
  className = "",
  children,
  id = "",
  bg = "bg-white",
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  bg?: string;
}) => (
  <section id={id} className={`py-20 md:py-28 ${bg} ${className}`}>
    {children}
  </section>
);

const WhyChooseUs = ({ onOpenForm }: WhyChooseUsProps) => {
  return (
    <Section bg="bg-gray-50">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
        <div className="lg:w-1/2">
          <h2 className="text-4xl md:text-5xl font-primary font-medium mb-8 text-gray-900 leading-tight">
            Why Choose Our <br />
            <span className="text-[#f31524]">Laser Machines?</span>
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            We combine world-class technology with local expertise to deliver
            machines that just work.
          </p>
          <div className="space-y-6">
            {[
              {
                title:
                  "Comprehensive range of sheet & tube laser cutting machines",
              },
              {
                title:
                  "Strong technical knowledge & application understanding",
              },
              {
                title: "Reliable service ecosystem",
              },
              {
                title: "Proven installations across industries",
              },
              {
                title: "Long-term performance & durability",
              },
              {
                title: "Customer-centric solution approach",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center gap-6 bg-white p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 flex-shrink-0 bg-[#f31524]/10 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#f31524]" />
                </div>

                <div className="flex-1">
                  <h4 className="text-xl font-medium text-gray-900 font-primary leading-snug">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="bg-white p-4 shadow-xl border border-gray-100 rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="bg-gray-100 aspect-[4/3] flex items-center justify-center overflow-hidden relative">
              <img
                src="https://dihcmuqusfdckdcadswg.supabase.co/storage/v1/object/public/images/page/banner.png"
                alt="Laser Machine"
                className="w-full h-full object-cover mix-blend-multiply transition-all duration-700"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Get the Right Laser Cutting Machine for Your Business
              </h3>
              {/* Text and Button Below Image */}
              <div className="flex flex-col items-center justify-center text-center gap-4">
                <p className="text-gray-700 text-base md:text-lg font-light">
                  Talk to our experts and find the best-fit solution for your application.
                </p>
                <button
                  onClick={onOpenForm}
                  className="bg-[#f31524] text-white px-8 py-3 font-medium hover:bg-[#d91220] transition-colors duration-300 shadow-lg w-full sm:w-auto"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default WhyChooseUs;
