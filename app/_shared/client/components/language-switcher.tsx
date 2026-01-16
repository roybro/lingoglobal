import { useTranslation } from "react-i18next";
import { ChevronDown, Check, Globe } from "lucide-react";
import { Button } from "~/_shared/client/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/_shared/client/components/ui/dropdown-menu";
import { cn } from "~/_shared/client/utils/cn";

const languages = [
  { code: "en", flag: "🇺🇸", name: "English" },
  { code: "id", flag: "🇮🇩", name: "Indonesia" },
  { code: "ru", flag: "🇷🇺", name: "Русский" },
] as const;

type LanguageCode = (typeof languages)[number]["code"];

interface LanguageSwitcherProps {
  variant?: "default" | "minimal" | "mobile";
  className?: string;
}

export function LanguageSwitcher({
  variant = "default",
  className,
}: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();

  const currentLang =
    languages.find((l) => l.code === i18n.language) || languages[0];

  const handleLanguageChange = (code: LanguageCode) => {
    i18n.changeLanguage(code);
  };

  if (variant === "mobile") {
    return (
      <div className={cn("space-y-1", className)}>
        <div className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-gray-500">
          <Globe className="h-4 w-4" />
          <span>{t("languages.en") ? "Language" : "Bahasa"}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant={i18n.language === lang.code ? "default" : "outline"}
              size="sm"
              onClick={() => handleLanguageChange(lang.code)}
              className="justify-center"
            >
              <span className="text-base">{lang.flag}</span>
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={variant === "minimal" ? "icon" : "default"}
          className={cn(
            variant === "minimal" && "h-9 w-9",
            className
          )}
        >
          {variant === "minimal" ? (
            <span className="text-lg">{currentLang.flag}</span>
          ) : (
            <>
              <span className="text-lg">{currentLang.flag}</span>
              <span className="text-sm font-medium">
                {t(`languages.${currentLang.code}`)}
              </span>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={cn(
              i18n.language === lang.code && "bg-gray-100"
            )}
          >
            <span className="text-lg">{lang.flag}</span>
            <span
              className={cn(
                "flex-1",
                i18n.language === lang.code && "font-medium text-gray-900"
              )}
            >
              {t(`languages.${lang.code}`)}
            </span>
            {i18n.language === lang.code && (
              <Check className="h-4 w-4 text-gray-900" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
