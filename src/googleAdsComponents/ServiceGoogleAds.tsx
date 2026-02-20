import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Settings, Users, ShieldCheck } from "lucide-react";


const SERVICE_SUPPORT = [
  {
    id: 1,
    title: "Pre-Sales Support",
    icon: CheckCircle2,
    items: [
      "Application consultation",
      "Material compatibility guidance",
      "Machine configuration recommendations",
    ],
  },
  {
    id: 2,
    title: "Installation & Training",
    icon: Settings,
    items: [
      "On-site installation support",
      "Operator training programs",
      "Software training & nesting guidance",
    ],
  },
  {
    id: 3,
    title: "After-Sales Support",
    icon: Users,
    items: [
      "Dedicated service team",
      "Remote & on-site technical assistance",
      "Spare parts availability",
      "Preventive maintenance guidance",
    ],
  },
  {
    id: 4,
    title: "Out-of-Warranty Support",
    icon: ShieldCheck,
    items: [
      "On-demand service assistance",
      "Component replacement & upgrades",
      "AMC (Annual Maintenance Contract) options",
    ],
  },
];


const ServiceSupportSection: React.FC = () => {
  return (
    <section className="bg-black text-white border-t border-zinc-800 py-24 md:py-30">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-primary font-light mb-4 tracking-tight">
            Comprehensive{" "}
            <span className="font-medium text-[#f31524]">
              Service & Support
            </span>
          </h2>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            From initial consultation to long-term maintenance, we're with you
            every step of the way.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_SUPPORT.map((service) => {
            const IconComponent = service.icon;

            return (
              <motion.div
                key={service.id}
                className="bg-zinc-800/50 border border-zinc-700 hover:border-[#f31524]/50 p-8 hover:bg-zinc-800/80 transition-all duration-300 hover:-translate-y-2 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: service.id * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto bg-[#f31524]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#f31524]/20 transition-all">
                  <IconComponent className="w-8 h-8 text-[#f31524]" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-6 font-primary text-center text-white">
                  {service.title}
                </h3>

                {/* Items */}
                <ul className="space-y-4">
                  {service.items.map((item, idx) => (
                    <motion.li
                      key={idx}
                      className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: service.id * 0.1 + idx * 0.05,
                      }}
                      viewport={{ once: true }}
                    >
                      <span className="w-1.5 h-1.5 bg-[#f31524] rounded-full flex-shrink-0 mt-2" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceSupportSection;