import { Instagram, Facebook } from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const LineIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M24 10.3c0-4.8-4.8-8.7-10.7-8.7S2.6 5.5 2.6 10.3c0 4.3 3.8 7.9 9 8.6.35.07.82.23.94.53.11.27.07.68.04.95l-.15.9c-.05.27-.21 1.05.92.57s6.1-3.59 8.32-6.15h-.01C23.19 14.02 24 12.27 24 10.3zM8.1 13.2H6a.56.56 0 0 1-.56-.56V8.4a.56.56 0 1 1 1.12 0v3.68h1.54a.56.56 0 1 1 0 1.12zm2.2-.56a.56.56 0 0 1-1.12 0V8.4a.56.56 0 1 1 1.12 0v4.24zm5.1 0a.56.56 0 0 1-1.01.34l-2.17-2.96v2.62a.56.56 0 1 1-1.12 0V8.4a.56.56 0 0 1 1.01-.34l2.17 2.96V8.4a.56.56 0 1 1 1.12 0v4.24zm3.46-2.68a.56.56 0 1 1 0 1.12h-1.54v.98h1.54a.56.56 0 1 1 0 1.12h-2.1a.56.56 0 0 1-.56-.56V8.4c0-.31.25-.56.56-.56h2.1a.56.56 0 1 1 0 1.12h-1.54v.98h1.54z" />
  </svg>
);

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/sol9bkk/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590673659643", icon: Facebook },
  { label: "TikTok", href: "https://www.tiktok.com/@sol9.bkk", icon: TikTokIcon },
  { label: "LINE", href: "https://line.me/R/ti/p/@sol9.bkk", icon: LineIcon },
];

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Dinner", href: "/dinner/" },
  { label: "Drinks", href: "/drinks/" },
  { label: "Find Us", href: "/contact/" },
];

const SiteFooter = () => {
  return (
    <footer className="bg-[#111110] border-t border-[#EDE8DC]/10 py-12 sm:py-16 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <a href="/" aria-label="SOL9 — Home">
          <img src="/sol9-white.png" alt="SOL9" className="h-14 sm:h-16 w-auto opacity-90" />
        </a>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.28em" }}
              className="uppercase text-[#C8B99A] hover:text-[#EDE8DC] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="text-center space-y-2">
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#C8B99A] text-sm leading-relaxed">
            Somerset Thong Lor, Sukhumvit Soi 55<br />
            Bangkok 10110, Thailand
          </p>
          <p style={{ fontFamily: "'Fraunces', serif", fontWeight: 300 }} className="text-[#6D7354] text-sm">
            Open weekdays 16:30 – Midnight, weekends 13:30 – Midnight
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#9B7A40]/40 text-[#C8B99A] hover:border-[#9B7A40] hover:text-[#EDE8DC] hover:bg-[#9B7A40]/10 transition-all duration-200"
              >
                <Icon className="w-[18px] h-[18px]" />
              </a>
            );
          })}
        </div>

        <div className="w-full pt-6 border-t border-[#EDE8DC]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C8B99A]/60 text-[9px] tracking-[0.24em] uppercase text-center sm:text-left">
            © {new Date().getFullYear()} SOL9 Thong Lor Social House. All rights reserved.
          </p>
          <p style={{ fontFamily: "'Jost', sans-serif" }} className="text-[#C8B99A]/60 text-[9px] tracking-[0.24em] uppercase text-center sm:text-right">
            THONG LOR, BANGKOK
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
