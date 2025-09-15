"use client";

import Link from "next/link";
import { Menu, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SegmentToggle } from "@/components/segment-toggle";
import { Logo } from "@/components/logo";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Grid: left (logo) | center (toggle) | right (nav) */}
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 md:h-28 md:px-8">
        {/* Left: Logo */}
        <div className="justify-self-start">
          <Link href="/" className="flex items-center gap-2" aria-label="Sage Consultancy - Home">
            <Logo className="h-16 w-36 text-primary md:h-24 md:w-72" />
          </Link>
        </div>

        {/* Center: Segment Toggle (desktop & mobile) */}
        <div className="justify-self-center">
          {/* Desktop toggle + info */}
          <div className="hidden items-center gap-2 md:flex">
            <SegmentToggle />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
                  <Info className="h-4 w-4 cursor-help text-muted-foreground" />
                  <span className="sr-only">About audience selection</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <p>Let us know who you are to see the most relevant content.</p>
              </PopoverContent>
            </Popover>
          </div>

          {/* Mobile toggle + info (keeps it centered) */}
          <div className="flex items-center justify-center gap-2 md:hidden">
            <SegmentToggle />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-auto w-auto p-0">
                  <Info className="h-4 w-4 cursor-help text-muted-foreground" />
                  <span className="sr-only">About audience selection</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <p>Let us know who you are to see the most relevant content.</p>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Right: Primary nav (desktop) + Sheet menu (mobile) */}
        <div className="justify-self-end">
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Button key={link.href} variant="ghost" asChild>
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </nav>

          {/* Mobile sheet (hamburger) */}
          <div className="flex items-center md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="mt-8 flex flex-col items-center gap-8">
                  <nav className="flex flex-col items-center gap-4">
                    {navLinks.map((link) => (
                      <SheetClose key={link.href} asChild>
                        <Button variant="ghost" asChild>
                          <Link href={link.href}>{link.label}</Link>
                        </Button>
                      </SheetClose>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
