// app/components/layout/Footer.tsx
import Link from "next/link";
import { Mountain, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";

// Footer links data for organization
const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Customers", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Press Kit", href: "#" },
    { name: "Contact Us", href: "/contact" },
  ],
  product: [
    { name: "Pricing", href: "/pricing" },
    { name: "Integrations", href: "#" },
    { name: "What's New", href: "#" },
    { name: "Templates", href: "#" },
  ],
  resources: [
    { name: "Resources Hub", href: "#" },
    { name: "Articles", href: "#" },
    { name: "Podcast", href: "#" },
    { name: "Guides & Reports", href: "#" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Getting Started", href: "#" },
    { name: "Security", href: "#" },
    { name: "System Status", href: "#" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Youtube, href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        {/* Top section: Logo and link columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2"
            >
              <Mountain className="h-6 w-6" />
              <span className="font-bold">product discovery platform</span>
            </Link>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 col-span-2 md:col-span-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                {footerLinks.product.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section: Copyright and social links */}
        <div className="mt-16 pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <span>
              © {new Date().getFullYear()} product discovery platform. All
              rights reserved.
            </span>
            <div className="flex gap-4">
              <Link
                href="/privacy"
                className="hover:text-white"
              >
                Privacy policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white"
              >
                Terms of service
              </Link>
            </div>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                className="hover:text-white"
              >
                <social.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
