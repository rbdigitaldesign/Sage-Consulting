import Link from "next/link";
import { Linkedin, Instagram, Facebook, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row md:px-6">
        <div className="flex flex-col items-center gap-2 text-center sm:items-start">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Sage Consultancy. All rights reserved.
          </p>
           <p className="text-sm text-muted-foreground">
            ABN 50 253 452 473
          </p>
          <nav aria-label="legal" className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/terms" className="hover:underline">Terms of use</Link>
            <Link href="/privacy" className="hover:underline">Privacy policy</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/company/sage-consultancy-au/about/?viewAsMember=true" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <a href="https://www.instagram.com/sageconsultancyau?igsh=MTV2c3pmaG83a3Vxdw%3D%3D" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-5 w-5" />
                </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <a href="https://www.facebook.com/SageConsultancy/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                    <Facebook className="h-5 w-5" />
                </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <Link href="/contact" aria-label="Contact">
                    <Mail className="h-5 w-5" />
                </Link>
            </Button>
        </div>
      </div>
    </footer>
  );
}
