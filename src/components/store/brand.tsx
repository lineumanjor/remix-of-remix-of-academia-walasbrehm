import { SiWhatsapp, SiTelegram, SiYoutube, SiTiktok, SiInstagram } from "react-icons/si";
import logo from "@/assets/walasbrehm-logo.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return <img src={logo.url} alt="Academia WalasBrehm" className={cn("h-10 w-auto object-contain", className)} />;
}

// Links are placeholders until the administrator configures them.
const SOCIALS = [
  { name: "facebook", Icon: Sifacebook, cls: "bg-[#26A5E4]", href: "https://https://www.facebook.com/p/Academia-WB-61583876072798/ }
  { name: "WhatsApp", Icon: SiWhatsapp, cls: "bg-[#25D366]", href: "https://wa.me/951736166" },
  { name: "YouTube", Icon: SiYoutube, cls: "bg-[#FF0000]", href: "https://youtube.com/" },
  { name: "TikTok", Icon: SiTiktok, cls: "bg-[#010101] ring-1 ring-white/30", href: "https://tiktok.com/" },
  { name: "Instagram", Icon: SiInstagram, cls: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]", href: "https://instagram.com/" },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-2.5", className)}>
      {SOCIALS.map(({ name, Icon, cls, href }) => (
        <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}
          className={cn("grid size-8 place-items-center rounded-full text-white transition-transform hover:scale-110", cls)}>
          <Icon className="size-4" />
        </a>
      ))}
    </div>
  );
}

export function GoldButton({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props}
      className={cn("inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 font-semibold text-primary-foreground shadow-[0_4px_18px_-6px_var(--gold)] transition hover:brightness-110 disabled:opacity-50", className)} />
  );
}
