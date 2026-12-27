import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { industries, services } from "@/content/site";

import { Logo } from "./Logo";

const linkClass =
  "relative py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-navy data-[status=active]:text-navy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:after:scale-x-100 data-[status=active]:after:scale-x-100";

const triggerClass =
  "inline-flex cursor-pointer items-center gap-1 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-navy focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:text-navy [&_svg]:size-4 [&_svg]:transition-transform data-[state=open]:[&_svg]:rotate-180";

const mobileLink =
  "block border-b border-border py-3.5 font-display text-lg font-semibold text-navy";
const mobileSubLink = "block py-2 text-[0.95rem] text-foreground/80 hover:text-navy";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/92 backdrop-blur-md">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="GoSync Global home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          <Link to="/" activeOptions={{ exact: true }} className={linkClass}>
            Home
          </Link>
          <Link to="/about" className={linkClass}>
            About Us
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className={triggerClass}>
              Services <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={14} className="w-80 p-2">
              <DropdownMenuItem asChild className="cursor-pointer px-3 py-2.5 font-semibold text-navy">
                <Link to="/services">All services</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {services.map((s) => (
                <DropdownMenuItem key={s.slug} asChild className="cursor-pointer gap-3 px-3 py-2.5">
                  <Link to="/services/$slug" params={{ slug: s.slug }}>
                    <s.icon className="size-4 text-brand-strong" />
                    {s.title}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className={triggerClass}>
              Industries We Serve <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={14} className="w-80 p-2">
              <DropdownMenuItem asChild className="cursor-pointer px-3 py-2.5 font-semibold text-navy">
                <Link to="/industries">All industries</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {industries.map((i) => (
                <DropdownMenuItem key={i.slug} asChild className="cursor-pointer px-3 py-2.5">
                  <Link to="/industries/$slug" params={{ slug: i.slug }}>
                    {i.title}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/how-it-works" className={linkClass}>
            How It Works
          </Link>
          <Link to="/why-gosync" className={linkClass}>
            Why GoSync
          </Link>
          <Link to="/contact" className={linkClass}>
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="brand" size="lg" className="hidden px-5 sm:inline-flex">
            <Link to="/contact">Request a Consultation</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="xl:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full overflow-y-auto p-6 sm:max-w-md">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <nav aria-label="Mobile" className="mt-8">
                <Link to="/" onClick={close} className={mobileLink}>
                  Home
                </Link>
                <Link to="/about" onClick={close} className={mobileLink}>
                  About Us
                </Link>
                <details className="group border-b border-border">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-display text-lg font-semibold text-navy">
                    Services
                    <ChevronDown className="size-5 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-4 pl-1">
                    <Link to="/services" onClick={close} className={mobileSubLink}>
                      All services
                    </Link>
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        onClick={close}
                        className={mobileSubLink}
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                </details>
                <details className="group border-b border-border">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-display text-lg font-semibold text-navy">
                    Industries We Serve
                    <ChevronDown className="size-5 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-4 pl-1">
                    <Link to="/industries" onClick={close} className={mobileSubLink}>
                      All industries
                    </Link>
                    {industries.map((i) => (
                      <Link
                        key={i.slug}
                        to="/industries/$slug"
                        params={{ slug: i.slug }}
                        onClick={close}
                        className={mobileSubLink}
                      >
                        {i.title}
                      </Link>
                    ))}
                  </div>
                </details>
                <Link to="/how-it-works" onClick={close} className={mobileLink}>
                  How It Works
                </Link>
                <Link to="/why-gosync" onClick={close} className={mobileLink}>
                  Why GoSync
                </Link>
                <Link to="/contact" onClick={close} className={mobileLink}>
                  Contact Us
                </Link>
              </nav>
              <Button asChild variant="brand" size="xl" className="mt-8 w-full">
                <Link to="/contact" onClick={close}>
                  Request a Consultation
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
