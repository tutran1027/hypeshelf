"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useAuth } from "@clerk/nextjs";
import { ReactNode, useMemo, useEffect } from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
if (!convexUrl) {
  throw new Error("Missing NEXT_PUBLIC_CONVEX_URL.");
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  const { getToken, isSignedIn } = useAuth();

  // memoize the client so we don't recreate it
  const convex = useMemo(() => {
    if (!convexUrl) {
      throw new Error("Missing NEXT_PUBLIC_CONVEX_URL");
    }
    return new ConvexReactClient(convexUrl);
  }, []); // empty deps is fine here

  useEffect(() => {
    if (!isSignedIn) {
      convex.clearAuth(); // clear when signed out
      return;
    }

    // token fetcher for convex auth
    const fetchToken = async () => {
      try {
        // trying both tokens to see which one works
        const defaultToken = await getToken();
        const templateToken = await getToken({ template: "convex" }).catch(
          () => null,
        );

        // debug token decoding (commented out)

        // prefer template token since that's what auth.config expects
        if (templateToken) {
          console.log("Using template token (may work despite azp mismatch)");
          return templateToken;
        }

        // fallback
        if (defaultToken) {
          console.log("Using default Clerk token");
          return defaultToken;
        }

        console.warn("No token available");
        return null;
      } catch (error) {
        console.error("Failed to get Clerk token:", error);
        return null;
      }
    };

    convex.setAuth(fetchToken);
  }, [getToken, isSignedIn, convex]);

  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
