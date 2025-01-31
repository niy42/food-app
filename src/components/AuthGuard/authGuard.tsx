"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { appendQueryParams, getToken, getUser } from "@/utils/utils";
import { AuthRoutes } from "@/routes/auth.routes";

interface AuthGuardProps {
  children: ReactNode;
}

const AuthGuard = (props: AuthGuardProps) => {
  const { children } = props;
  const router = useRouter();
  const pathname = usePathname();

  const isAuthRoute = (path: string): boolean => {
    return Object.values(AuthRoutes).includes(path as AuthRoutes);
  };

  useEffect(
    () => {
      if (!router) {
        return;
      }

      const token = getToken();
      const user = getUser();

      if (!user || !token) {
        if (!isAuthRoute(pathname)) {
          router.replace(
            appendQueryParams(AuthRoutes.login, { redirect: btoa(pathname) })
          );
          router.refresh();
        } else {
          return;
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname]
  );

  return <>{children}</>;
};

export default AuthGuard;
