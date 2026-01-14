import Link from "next/link";
import { Mountain, Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

const footerLinks = {
  turak: [
    { name: "Összes túra", href: "/turak" },
    { name: "Hegyi túrák", href: "/turak?kategoria=hegyi" },
    { name: "Vízi kalandok", href: "/turak?kategoria=vizi" },
    { name: "Kerékpártúrák", href: "/turak?kategoria=kerekpar" },
  ],
  ceg: [
    { name: "Rólunk", href: "/rolunk" },
    { name: "Kapcsolat", href: "/kapcsolat" },
    { name: "ÁSZF", href: "/aszf" },
    { name: "Adatvédelem", href: "/adatvedelem" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo és leírás */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Mountain className="h-8 w-8" />
              <span className="font-montserrat text-xl font-bold">
                Urban Sherpa
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Csoportos kalandtúrák és egyedi utazási élmények professzionális
              túravezetőkkel.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-secondary"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-secondary"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Túráink */}
          <div>
            <h3 className="mb-4 font-montserrat text-lg font-semibold">
              Túráink
            </h3>
            <ul className="space-y-2">
              {footerLinks.turak.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Céginfo */}
          <div>
            <h3 className="mb-4 font-montserrat text-lg font-semibold">
              Információk
            </h3>
            <ul className="space-y-2">
              {footerLinks.ceg.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kapcsolat */}
          <div>
            <h3 className="mb-4 font-montserrat text-lg font-semibold">
              Kapcsolat
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@urbansherpa.travel" className="hover:text-secondary">
                  info@urbansherpa.travel
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <a href="tel:+36301234567" className="hover:text-secondary">
                  +36 30 123 4567
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>1234 Budapest, Kaland utca 1.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            &copy; {new Date().getFullYear()} Urban Sherpa Travel. Minden jog
            fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}
