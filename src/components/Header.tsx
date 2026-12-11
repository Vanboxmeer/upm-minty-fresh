import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import { Menu, X, ChevronDown, Palette, Code, Megaphone, Handshake } from "lucide-react";
import { useState } from "react";
import confetti from "canvas-confetti";
import { ThemeToggle } from "@/components/ThemeToggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollToCoveragePackages = () => {
    if (window.location.pathname !== '/') {
      window.location.href = '/#package-selector';
    } else {
      const packageSection = document.querySelector('[data-section="package-selector"]');
      if (packageSection) {
        const offsetTop = packageSection.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    }
  };
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-form');
    if (contactSection) {
      const offsetTop = contactSection.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const handleLogoHover = () => {
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <header className="w-full bg-background/95 backdrop-blur-sm border-b border-border fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center">
          <a href="/" className="block" onMouseEnter={handleLogoHover}>
            <img src="/lovable-uploads/upm-logo.png" alt="UPM Logo" className="h-12 w-auto retro-logo-hover header-logo-pulse" />
          </a>
        </div>

        {/* Desktop Navigation — Order: Home, News, Apps, Services, Contact */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="flex items-center space-x-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors">Home</a>
            <a href="/blog" className="text-foreground hover:text-primary transition-colors">News</a>
            <a href="/our-products" className="text-foreground hover:text-primary transition-colors">Apps</a>
            <a href="/#request-a-tool" className="text-foreground hover:text-primary transition-colors">Request a tool</a>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors bg-transparent border-none cursor-pointer">
                Services
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-[200px] bg-popover border border-border">
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="cursor-pointer">
                    <Megaphone className="h-4 w-4 mr-2 opacity-60" />
                    Marketing Services
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-popover border border-border">
                    <DropdownMenuItem asChild>
                      <a href="/services#kol-collaborations" className="w-full cursor-pointer text-sm">KOL Collaborations</a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href="/services#press-release" className="w-full cursor-pointer text-sm">Press Release Services</a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href="/services#publications" className="w-full cursor-pointer text-sm">Publications &amp; Placements</a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href="/services#interviews" className="w-full cursor-pointer text-sm">Interviews & Spaces</a>
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuItem asChild>
                  <a href="/media-for-brands" className="w-full cursor-pointer flex items-center">
                    <Palette className="h-4 w-4 mr-2 opacity-60" />
                    Fullmedia Alchemist
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/alchemist-reach" className="w-full cursor-pointer flex items-center">
                    <Handshake className="h-4 w-4 mr-2 opacity-60" />
                    Alchemist Reach
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/vibe-coding" className="w-full cursor-pointer flex items-center">
                    <Code className="h-4 w-4 mr-2 opacity-60" />
                    App Development
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <button onClick={scrollToContact} className="text-foreground hover:text-primary transition-colors bg-transparent border-none cursor-pointer">Contact</button>
          </nav>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="synthwave" size="sm" className="group relative overflow-hidden" onClick={scrollToCoveragePackages}>
              Start a Campaign
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-retro-cyan/20 to-transparent group-hover:animate-[synthwave-scan_1s_ease-in-out] pointer-events-none" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation — Order: Home, News, Apps, Services, Contact */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="/" className="text-foreground hover:text-primary transition-colors">Home</a>
            <a href="/blog" className="text-foreground hover:text-primary transition-colors">News</a>
            <a href="/our-products" className="text-foreground hover:text-primary transition-colors">Apps</a>

            {/* Mobile Services Menu */}
            <div className="flex flex-col space-y-2">
              <span className="text-foreground font-medium">Services</span>
              <div className="pl-4 space-y-2">
                <a href="/services" className="text-foreground hover:text-primary transition-colors block text-sm">Marketing Services</a>
                <div className="pl-4 space-y-1">
                  <a href="/services#kol-collaborations" className="text-foreground hover:text-primary transition-colors block text-xs">KOL Collaborations</a>
                  <a href="/services#press-release" className="text-foreground hover:text-primary transition-colors block text-xs">Press Release Services</a>
                  <a href="/services#publications" className="text-foreground hover:text-primary transition-colors block text-xs">Publications</a>
                  <a href="/services#interviews" className="text-foreground hover:text-primary transition-colors block text-xs">Interviews & Spaces</a>
                </div>
                <a href="/media-for-brands" className="text-foreground hover:text-primary transition-colors block text-sm">Fullmedia Alchemist</a>
                <a href="/alchemist-reach" className="text-foreground hover:text-primary transition-colors block text-sm">Alchemist Reach</a>
                <a href="/vibe-coding" className="text-foreground hover:text-primary transition-colors block text-sm">App Development</a>
              </div>
            </div>

            <button onClick={scrollToContact} className="text-foreground hover:text-primary transition-colors bg-transparent border-none cursor-pointer text-left">Contact</button>
            <div className="flex flex-col space-y-2 pt-4 border-t border-border">
              <ThemeToggle />
              <Button variant="synthwave" size="sm" className="group relative overflow-hidden" onClick={scrollToCoveragePackages}>
                Start a Campaign
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-retro-cyan/20 to-transparent group-hover:animate-[synthwave-scan_1s_ease-in-out] pointer-events-none" />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
