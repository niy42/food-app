"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { appendQueryParams, getToken } from "@/utils/utils";
import { AuthRoutes } from "@/routes/auth.routes";
import { Provider } from "react-redux";
import { persistor, store } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { PFToast } from "../PFToast";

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

      if (!token) {
        if (!isAuthRoute(pathname)) {
          router.replace(
            appendQueryParams(AuthRoutes.login, { redirect: btoa(pathname) })
          );
          router.refresh();
        } else {
          router.refresh();
          return;
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pathname]
  );

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
        <div className="pointer-events-none">
          <PFToast />
        </div>
      </PersistGate>
    </Provider>
  );
};

export default AuthGuard;
