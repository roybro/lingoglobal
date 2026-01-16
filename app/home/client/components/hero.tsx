import { useTranslation } from "react-i18next";
import { WhatsAppIcon, TelegramIcon } from "~/_shared/client/icons";
import { Button } from "~/_shared/client/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/1234567890"; // Replace with actual number
const TELEGRAM_LINK = "https://t.me/lingoglobal"; // Replace with actual link

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 500 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
    >
      {/* Background circles */}
      <circle cx="250" cy="200" r="180" fill="#f5f5f5" />
      <circle cx="250" cy="200" r="140" fill="#e5e5e5" />

      {/* Globe */}
      <circle cx="250" cy="180" r="100" fill="#171717" />
      <ellipse cx="250" cy="180" rx="100" ry="30" stroke="#404040" strokeWidth="1.5" fill="none" />
      <ellipse cx="250" cy="180" rx="60" ry="100" stroke="#404040" strokeWidth="1.5" fill="none" />
      <line x1="150" y1="180" x2="350" y2="180" stroke="#404040" strokeWidth="1.5" />
      <ellipse cx="250" cy="140" rx="85" ry="20" stroke="#404040" strokeWidth="1.5" fill="none" />
      <ellipse cx="250" cy="220" rx="85" ry="20" stroke="#404040" strokeWidth="1.5" fill="none" />

      {/* Speech bubbles */}
      <g transform="translate(80, 80)">
        <rect x="0" y="0" width="80" height="50" rx="8" fill="white" stroke="#e5e5e5" strokeWidth="2" />
        <text x="40" y="30" textAnchor="middle" fill="#171717" fontSize="12" fontWeight="600">Hello!</text>
        <polygon points="30,50 40,65 50,50" fill="white" stroke="#e5e5e5" strokeWidth="2" />
      </g>

      <g transform="translate(340, 100)">
        <rect x="0" y="0" width="80" height="50" rx="8" fill="white" stroke="#e5e5e5" strokeWidth="2" />
        <text x="40" y="30" textAnchor="middle" fill="#171717" fontSize="12" fontWeight="600">Привет!</text>
        <polygon points="30,50 40,65 50,50" fill="white" stroke="#e5e5e5" strokeWidth="2" />
      </g>

      <g transform="translate(180, 300)">
        <rect x="0" y="0" width="80" height="50" rx="8" fill="white" stroke="#e5e5e5" strokeWidth="2" />
        <text x="40" y="30" textAnchor="middle" fill="#171717" fontSize="12" fontWeight="600">Halo!</text>
        <polygon points="30,-15 40,0 50,-15" fill="white" stroke="#e5e5e5" strokeWidth="2" />
      </g>

      {/* People icons */}
      <g transform="translate(100, 250)">
        <circle cx="20" cy="15" r="12" fill="#525252" />
        <path d="M5 45 Q5 30 20 30 Q35 30 35 45" fill="#525252" />
      </g>

      <g transform="translate(360, 230)">
        <circle cx="20" cy="15" r="12" fill="#737373" />
        <path d="M5 45 Q5 30 20 30 Q35 30 35 45" fill="#737373" />
      </g>

      {/* Decorative dots */}
      <circle cx="70" cy="150" r="5" fill="#d4d4d4" />
      <circle cx="430" cy="180" r="5" fill="#d4d4d4" />
      <circle cx="120" cy="320" r="4" fill="#d4d4d4" />
      <circle cx="380" cy="320" r="4" fill="#d4d4d4" />

      {/* Connection lines */}
      <path d="M130 270 Q180 250 200 200" stroke="#e5e5e5" strokeWidth="2" strokeDasharray="4 4" fill="none" />
      <path d="M380 260 Q340 240 300 200" stroke="#e5e5e5" strokeWidth="2" strokeDasharray="4 4" fill="none" />
    </svg>
  );
}

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen bg-white pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gray-100 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 bg-gray-50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <div className="text-left">
            {/* Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-gray-700 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-gray-900 rounded-full animate-pulse" />
              {t("hero.badge")}
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up animate-fade-up-delay-1 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              <span className="text-gray-900">{t("hero.headline")}</span>
              <br />
              <span className="text-gray-400">{t("hero.headlineAccent")}</span>
            </h1>

            {/* Subheadline */}
            <p className="animate-fade-up animate-fade-up-delay-2 mt-6 text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed">
              {t("hero.subheadline")}
            </p>

            {/* CTA Buttons */}
            <div className="animate-fade-up animate-fade-up-delay-3 mt-8 flex flex-col sm:flex-row items-start gap-4">
              <Button size="lg" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-5 h-5" />
                  {t("hero.cta_primary")}
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">
                  <TelegramIcon className="w-5 h-5" />
                  {t("hero.cta_secondary")}
                </a>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="animate-fade-up animate-fade-up-delay-4 mt-10 flex flex-wrap items-center gap-8 text-gray-400">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-display font-bold text-gray-900">
                  60+
                </span>
                <span className="text-sm text-left">
                  {t("hero.stat_years")}
                  <br />
                  {t("hero.stat_experience")}
                </span>
              </div>
              <div className="w-px h-8 bg-gray-200" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-display font-bold text-gray-900">
                  20M+
                </span>
                <span className="text-sm text-left">
                  {t("hero.stat_students")}
                  <br />
                  {t("hero.stat_helped")}
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Illustration */}
          <div className="animate-fade-up animate-fade-up-delay-2 relative lg:pl-8">
            <div className="relative">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
