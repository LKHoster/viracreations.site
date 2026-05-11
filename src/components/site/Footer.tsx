import { MessageCircle } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-gold mt-24">
    <div className="container py-10 grid gap-6 md:grid-cols-3 items-center">
      <div>
        <p className="font-display text-xl text-gold-gradient">VIRA CREATIONS</p>
        <p className="text-sm text-muted-foreground mt-1">Type your dream, make your style.</p>
      </div>
      <div className="text-sm text-muted-foreground md:text-center">
        © {new Date().getFullYear()} Vira Editz. All designs reserved.
      </div>
      <div className="md:text-right">
        <a
          href="https://wa.me/+94783810811?text=need+design"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-glow transition-colors"
        >
          <MessageCircle className="w-4 h-4" /> +94 78 381 0811
        </a>
      </div>
    </div>
  </footer>
);
