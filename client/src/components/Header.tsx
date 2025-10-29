import { ShoppingCart, Search, Menu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
  onLanguageChange?: (lang: string) => void;
  currentLanguage?: string;
}

export default function Header({
  cartItemCount = 0,
  onCartClick,
  onLanguageChange,
  currentLanguage = "FR",
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-6">
          <button
            data-testid="button-mobile-menu"
            className="lg:hidden"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              console.log("Mobile menu toggled");
            }}
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="font-display text-lg font-bold text-primary-foreground">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold leading-none">Atlas Game Hub</span>
              <span className="text-xs text-muted-foreground">Algeria</span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            <a
              href="#templates"
              data-testid="link-templates"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              Templates
            </a>
            <a
              href="#configurator"
              data-testid="link-configurator"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              Configurator
            </a>
            <a
              href="#shop"
              data-testid="link-shop"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              Shop
            </a>
            <a
              href="#prebuilts"
              data-testid="link-prebuilts"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              Prebuilts
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              data-testid="input-search"
              placeholder="Search parts..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                console.log("Search:", e.target.value);
              }}
              className="h-9 w-[200px] rounded-md border bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring lg:w-[300px]"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" data-testid="button-language-toggle">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  onLanguageChange?.("FR");
                  console.log("Language changed to French");
                }}
                data-testid="option-language-fr"
              >
                Français (FR)
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  onLanguageChange?.("AR");
                  console.log("Language changed to Arabic");
                }}
                data-testid="option-language-ar"
              >
                العربية (AR)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => {
              onCartClick?.();
              console.log("Cart clicked");
            }}
            data-testid="button-cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-xs"
                data-testid="badge-cart-count"
              >
                {cartItemCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t lg:hidden">
          <nav className="flex flex-col gap-4 p-4">
            <a
              href="#templates"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-templates"
            >
              Templates
            </a>
            <a
              href="#configurator"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-configurator"
            >
              Configurator
            </a>
            <a
              href="#shop"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-shop"
            >
              Shop
            </a>
            <a
              href="#prebuilts"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-prebuilts"
            >
              Prebuilts
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
