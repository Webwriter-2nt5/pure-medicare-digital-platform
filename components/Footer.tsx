import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-surface-container-highest border-t border-outline-variant py-xl px-margin-mobile md:px-margin-desktop mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-md">
        <div className="md:col-span-2">
          <div className="font-headline-sm text-headline-sm font-bold text-primary mb-sm">
            Pure Medicare
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-4 max-w-sm">
            Clinical Excellence in Dhaka. Providing advanced, evidence-based
            treatments for your skin and hair concerns.
          </p>
          <p className="font-caption text-caption text-on-surface-variant">
            © {new Date().getFullYear()} Pure Medicare. All rights reserved. Dhaka, Bangladesh.
          </p>
        </div>
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            Quick Links
          </h4>
          <ul className="space-y-4">
            <li>
              <Link href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Patient Portal
              </Link>
            </li>
            <li>
              <Link href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/about" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                About Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-md text-label-md text-on-surface mb-4">
            Legal
          </h4>
          <ul className="space-y-4">
            <li>
              <Link href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
