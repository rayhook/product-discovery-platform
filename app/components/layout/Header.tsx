"use client";

import Link from "next/link";
import { Menu, Mountain } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DemoRequestForm } from "@/app/components/forms/DemoRequestForm";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

// A reusable component for list items in the navigation menu dropdown
const ListItem = ({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};

// Navigation links data for DRY principle
const navLinks = [
  {
    trigger: "Platform",
    items: [
      {
        href: "/#",
        title: "Product Discovery",
        description: "Understand customer needs.",
      },
      {
        href: "/#",
        title: "UX Research",
        description: "Validate concepts and designs.",
      },
    ],
  },
  {
    trigger: "Solutions",
    items: [
      {
        href: "/#",
        title: "For Product Managers",
        description: "Prioritize with confidence.",
      },
      {
        href: "/#",
        title: "For Designers",
        description: "Create user-centric designs.",
      },
    ],
  },
  {
    trigger: "Resources",
    items: [
      {
        href: "/#",
        title: "Blog",
        description: "Latest insights and articles.",
      },
      {
        href: "/#",
        title: "Case Studies",
        description: "See how other companies succeed.",
      },
    ],
  },
];

const Header = () => {
  const [isDemoDialogOpen, setDemoDialogOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo and Desktop Navigation */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <Mountain className="h-6 w-6" />
            <span className="font-bold">product discovery platform</span>
          </Link>
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.trigger}>
                  <NavigationMenuTrigger>{link.trigger}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {link.items.map((item) => (
                        <ListItem
                          key={item.title}
                          href={item.href}
                          title={item.title}
                        >
                          {item.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/enterprise"
                    className={navigationMenuTriggerStyle()}
                  >
                    Enterprise
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/pricing"
                  className={navigationMenuTriggerStyle()}
                >
                  Pricing
                </Link>
              </NavigationMenuLink>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost">Log in</Button>
          <Dialog
            open={isDemoDialogOpen}
            onOpenChange={setDemoDialogOpen}
          >
            <DialogTrigger asChild>
              <Button variant="outline">Request a demo</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Request a Demo</DialogTitle>
                <DialogDescription>
                  Fill out the form below and our team will get back to you
                  shortly.
                </DialogDescription>
              </DialogHeader>
              <DemoRequestForm onSuccess={() => setDemoDialogOpen(false)} />
            </DialogContent>
          </Dialog>
          <Button>Get started free</Button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 py-6">
                <Link
                  href="/"
                  className="flex items-center gap-2 mb-4"
                >
                  <Mountain className="h-6 w-6" />
                  <span className="font-bold">product discovery platform</span>
                </Link>
                {/* Mobile Navigation Links */}
                {navLinks.map((link) => (
                  <div
                    key={link.trigger}
                    className="grid gap-2"
                  >
                    <h4 className="font-semibold">{link.trigger}</h4>
                    {link.items.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  href="/enterprise"
                  className="font-semibold"
                >
                  Enterprise
                </Link>
                <Link
                  href="/pricing"
                  className="font-semibold"
                >
                  Pricing
                </Link>

                {/* Mobile Action Buttons */}
                <div className="mt-6 flex flex-col gap-2">
                  <Button variant="ghost">Log in</Button>
                  <Button variant="outline">Request a demo</Button>
                  <Button>Get started free</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
