import { Twitter, Instagram, Linkedin, Dribbble, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface pt-24 pb-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#" className="font-display font-bold text-3xl tracking-tighter text-primary mb-6 block">
              TARUN SHANJAY
            </a>
            <p className="text-muted max-w-sm mb-8 text-lg">
              Blending imagination with visual reality through striking graphic design and VFX.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-3 bg-background rounded-full text-foreground hover:text-primary hover:scale-110 transition-all border border-border">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-3 bg-background rounded-full text-foreground hover:text-primary hover:scale-110 transition-all border border-border">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-background rounded-full text-foreground hover:text-primary hover:scale-110 transition-all border border-border">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-3 bg-background rounded-full text-foreground hover:text-primary hover:scale-110 transition-all border border-border">
                <Dribbble size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-foreground mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-muted hover:text-foreground transition-colors">About</a></li>
              <li><a href="#work" className="text-muted hover:text-foreground transition-colors">Selected Work</a></li>
              <li><a href="#experience" className="text-muted hover:text-foreground transition-colors">Experience</a></li>
              <li><a href="#contact" className="text-muted hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-6">Newsletter</h4>
            <p className="text-muted text-sm mb-4">
              Subscribe to receive updates on new projects and design insights. No spam, ever.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-background border border-border rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                required
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 aspect-square bg-primary text-primary-fg rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© {new Date().getFullYear()} Tarun Shanjay S L. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
