import { useTranslation } from "react-i18next";
import { ArrowRight, Check, MapPin, Users } from "lucide-react";
import { Button } from "~/_shared/client/components/ui/button";

export function Courses() {
  const { t } = useTranslation();

  const courses = [
    {
      key: "englishForIndonesian",
      flag: "🇮🇩",
      flagAlt: "🇬🇧",
    },
    {
      key: "englishForRussian",
      flag: "🇷🇺",
      flagAlt: "🇬🇧",
    },
  ];

  return (
    <section id="courses" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-gray-200 text-gray-700 text-sm font-medium rounded-full mb-4">
            {t("courses.badge")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            {t("courses.title")}
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            {t("courses.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <article
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Card Header */}
              <div className="relative p-8 bg-gray-900">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-4xl">
                    <span>{course.flag}</span>
                    <ArrowRight className="w-6 h-6 text-gray-500" />
                    <span>{course.flagAlt}</span>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {t(`courses.${course.key}.title`)}
                </h3>
                <p className="text-gray-400 mt-1">
                  {t(`courses.${course.key}.subtitle`)}
                </p>
              </div>

              {/* Card Body */}
              <div className="p-8">
                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    {t(`courses.${course.key}.age`)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {t(`courses.${course.key}.location`)}
                  </span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {t(`courses.${course.key}.description`)}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {(t(`courses.${course.key}.features`, { returnObjects: true }) as string[]).map(
                    (feature: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check className="w-4 h-4 text-gray-900" />
                        {feature}
                      </li>
                    )
                  )}
                </ul>

                <div className="flex items-center gap-4">
                  <Button className="flex-1">
                    {t("courses.learnMore")}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button variant="outline">
                    {t("courses.brochure")}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
