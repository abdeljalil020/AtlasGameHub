import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-20">
      <div className="container px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="font-display text-lg font-bold text-primary-foreground">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold leading-none">Atlas Game Hub</span>
                <span className="text-xs text-muted-foreground">Algeria</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium gaming PCs and components for Algeria. Expert assembly, nationwide delivery.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#templates" className="text-muted-foreground hover:text-primary transition-colors">
                  Templates
                </a>
              </li>
              <li>
                <a href="#configurator" className="text-muted-foreground hover:text-primary transition-colors">
                  Configurator
                </a>
              </li>
              <li>
                <a href="#shop" className="text-muted-foreground hover:text-primary transition-colors">
                  Shop Parts
                </a>
              </li>
              <li>
                <a href="#support" className="text-muted-foreground hover:text-primary transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+213 555 123 456</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@atlasgamehub.dz</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Alger & Oran, Algeria</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg border hover-elevate active-elevate-2 transition-all"
                data-testid="link-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg border hover-elevate active-elevate-2 transition-all"
                data-testid="link-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Atlas Game Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
