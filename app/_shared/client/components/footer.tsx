import { useTranslation } from "react-i18next";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { GlobeIcon } from "~/_shared/client/icons";
import { cn } from "~/_shared/client/utils/cn";

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

function FooterLink({ href, children, className }: FooterLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "text-gray-400 hover:text-white transition-colors",
        className
      )}
    >
      {children}
    </a>
  );
}

interface SocialLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  return (
    <a
      href={href}
      className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  );
}

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const { t } = useTranslation();

  const socialLinks = [
    { href: "#", label: "Facebook", icon: <Facebook className="w-5 h-5" /> },
    { href: "#", label: "Instagram", icon: <Instagram className="w-5 h-5" /> },
    { href: "#", label: "YouTube", icon: <Youtube className="w-5 h-5" /> },
  ];

  const courseLinks = [
    { href: "#", label: t("footer.englishForIndonesian") },
    { href: "#", label: t("footer.englishForRussian") },
  ];

  const companyLinks = [
    { href: "#", label: t("footer.aboutUs") },
    { href: "#", label: t("footer.careers") },
    { href: "#", label: t("footer.blog") },
    { href: "#", label: t("footer.press") },
  ];

  const legalLinks = [
    { href: "#", label: t("footer.privacy") },
    { href: "#", label: t("footer.terms") },
    { href: "#", label: t("footer.cookies") },
  ];

  return (
    <footer id="contact" className={cn("bg-gray-950 text-white", className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <GlobeIcon className="w-6 h-6 text-gray-900" />
              </div>
              <span className="font-display font-bold text-xl">
                Lingo<span className="text-gray-400">Global</span>
              </span>
            </a>
            <p className="mt-4 text-gray-400 max-w-sm">
              {t("footer.description")}
            </p>
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((link) => (
                <SocialLink key={link.label} {...link} />
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              {t("footer.coursesTitle")}
            </h4>
            <ul className="space-y-3">
              {courseLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              {t("footer.companyTitle")}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">
              {t("footer.contactTitle")}
            </h4>
            <ul className="space-y-3 text-gray-400">
              <li>The Plaza Office Tower</li>
              <li>Level 22 #A2</li>
              <li>Jl. M.H. Thamrin</li>
              <li>Jakarta Pusat 10350</li>
              <li className="pt-2">
                <a
                  href="tel:08111370000"
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  0811-137-0000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">{t("footer.copyright")}</p>
          <div className="flex items-center gap-6 text-sm">
            {legalLinks.map((link) => (
              <FooterLink
                key={link.label}
                href={link.href}
                className="text-gray-500 hover:text-white"
              >
                {link.label}
              </FooterLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
