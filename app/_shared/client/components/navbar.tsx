import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { GlobeIcon, WhatsAppIcon, TelegramIcon } from "~/_shared/client/icons";
import { Button } from "~/_shared/client/components/ui/button";
import { LanguageSwitcher } from "~/_shared/client/components/language-switcher";
import { cn } from "~/_shared/client/utils/cn";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

function NavLink({ href, children, className, onClick }: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "text-gray-600 hover:text-gray-900 transition-colors font-medium",
        className
      )}
    >
      {children}
    </a>
  );
}

interface NavbarProps {
  className?: string;
}

const WHATSAPP_LINK = "https://wa.me/1234567890"; // Replace with actual number
const TELEGRAM_LINK = "https://t.me/lingoglobal"; // Replace with actual link

export function Navbar({ className }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();

  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { href: "#courses", label: t("nav.courses") },
    { href: "#about", label: t("nav.about") },
    { href: "#locations", label: t("nav.locations") },
    { href: "#contact", label: t("nav.contact") },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center">
              <GlobeIcon className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-gray-900">
              Lingo<span className="text-gray-500">Global</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Button variant="outline" asChild>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="w-4 h-4" />
                {t("nav.whatsapp")}
              </a>
            </Button>
            <Button asChild>
              <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">
                <TelegramIcon className="w-4 h-4" />
                {t("nav.telegram")}
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                className="block py-2"
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-gray-100">
              <LanguageSwitcher variant="mobile" />
            </div>
            <div className="pt-3 flex flex-col gap-2">
              <Button variant="outline" className="w-full" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="w-4 h-4" />
                  {t("nav.whatsapp")}
                </a>
              </Button>
              <Button className="w-full" asChild>
                <a href={TELEGRAM_LINK} target="_blank" rel="noopener noreferrer">
                  <TelegramIcon className="w-4 h-4" />
                  {t("nav.telegram")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
