"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

export default function ConditionalLayout({
  children,
}: ConditionalLayoutProps) {
  const pathname = usePathname();

  // Pages where navbar should be hidden
  const hideNavbarPages = ["/sign-in", "/register"];
  const shouldHideNavbar = hideNavbarPages.includes(pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {!shouldHideNavbar && <Navbar />}
      <main className="flex-1">{children}</main>
      {!shouldHideNavbar && <Footer />}
    </div>
  );
}
