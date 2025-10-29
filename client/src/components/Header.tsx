import { Search, Menu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CartSheet from "./CartSheet";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  onLanguageChange?: (lang: string) => void;
  currentLanguage?: string;
}

export default function Header({
  onLanguageChange,
  currentLanguage,
}: HeaderProps) {
  const { t, i18n } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    onLanguageChange?.(lng);
  };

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
              <span className="font-heading text-lg font-bold leading-none">{t('header.brandName')}</span>
              <span className="text-xs text-muted-foreground">{t('header.brandTagline')}</span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            <a
              href="#templates"
              data-testid="link-templates"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              {t('header.templates')}
            </a>
            <a
              href="#configurator"
              data-testid="link-configurator"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              {t('header.configurator')}
            </a>
            <a
              href="#shop"
              data-testid="link-shop"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              {t('header.shop')}
            </a>
            <a
              href="#prebuilts"
              data-testid="link-prebuilts"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
            >
              {t('header.prebuilts')}
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              data-testid="input-search"
              placeholder={t('header.searchPlaceholder')}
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
                onClick={() => changeLanguage("fr")}
                data-testid="option-language-fr"
              >
                {t('header.languageFR')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => changeLanguage("ar")}
                data-testid="option-language-ar"
              >
                {t('header.languageAR')}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => changeLanguage("en")}
                data-testid="option-language-en"
              >
                {t('header.languageEN')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <CartSheet />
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
              {t('header.templates')}
            </a>
            <a
              href="#configurator"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-configurator"
            >
              {t('header.configurator')}
            </a>
            <a
              href="#shop"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-shop"
            >
              {t('header.shop')}
            </a>
            <a
              href="#prebuilts"
              className="font-heading text-sm font-semibold transition-colors hover:text-primary"
              data-testid="link-mobile-prebuilts"
            >
              {t('header.prebuilts')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
