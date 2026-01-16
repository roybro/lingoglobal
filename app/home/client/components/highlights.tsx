import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "~/_shared/client/components/ui/button";

export function Highlights() {
  const { t } = useTranslation();

  const highlights = [
    { key: "experience" },
    { key: "countries" },
    { key: "students" },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-mesh text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium rounded-full mb-4">
            {t("highlights.badge")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            {t("highlights.title")}
          </h2>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            {t("highlights.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="text-center p-8 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="inline-flex items-baseline gap-1">
                <span className="font-display text-6xl md:text-7xl font-bold text-white">
                  {t(`highlights.${item.key}.stat`)}
                </span>
                <span className="text-xl text-white/60">
                  {t(`highlights.${item.key}.label`)}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {t(`highlights.${item.key}.title`)}
              </h3>
              <p className="mt-2 text-white/60">
                {t(`highlights.${item.key}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* EPI Section */}
        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <span className="inline-block px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full mb-4">
                {t("highlights.epi.badge")}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                {t("highlights.epi.title")}
              </h3>
              <p className="mt-4 text-white/70 leading-relaxed">
                {t("highlights.epi.description")}
              </p>
              <Button variant="white" className="mt-6">
                {t("highlights.epi.cta")}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="shrink-0">
              <div className="w-48 h-48 rounded-full bg-white flex items-center justify-center">
                <div className="text-center">
                  <span className="block text-5xl font-display font-bold text-gray-900">
                    #123
                  </span>
                  <span className="text-gray-500 text-sm">
                    {t("highlights.epi.statsLabel")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
