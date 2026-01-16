import { useTranslation } from "react-i18next";
import { WhatsAppIcon, TelegramIcon } from "~/_shared/client/icons";
import { Button } from "~/_shared/client/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/1234567890"; // Replace with actual number
const TELEGRAM_LINK = "https://t.me/lingoglobal"; // Replace with actual link

export function CTA() {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative p-8 md:p-16 bg-gray-900 rounded-3xl overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/5 rounded-full blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/5 rounded-full blur-2xl" />
          </div>

          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {t("cta.title")}
            </h2>
            <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
              {t("cta.subtitle")}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="white" size="lg" className="w-full sm:w-auto" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-5 h-5" />
                  {t("cta.whatsapp")}
                </a>
              </Button>
              <Button variant="whiteOutline" size="lg" className="w-full sm:w-auto" asChild>
                <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">
                  <TelegramIcon className="w-5 h-5" />
                  {t("cta.telegram")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
