"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getCookie } from "@/utils/cookies";

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Routes that don't require authentication
  const publicRoutes = ["/sign-in", "/register"];
  const isPublicRoute = publicRoutes.includes(pathname);

  useEffect(() => {
    const checkAuth = () => {
      const token = getCookie("auth_token");

      if (!token && !isPublicRoute) {
        // No token and trying to access protected route - redirect to sign-in
        router.push("/sign-in");
        return;
      }

      if (token && isPublicRoute) {
        // Has token but on public route - redirect to home
        router.push("/");
        return;
      }

      setIsAuthenticated(!!token);
      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, router, isPublicRoute]);

  // Don't render children if not authenticated and not on public route
  if (!isAuthenticated && !isPublicRoute) {
    return null;
  }

  return <>{children}</>;
}
