"use client";

import { useUser, useClerk } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const ProtectedPage = ({ children }: { children: React.ReactNode }) => {
  const { isSignedIn } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isSignedIn) {
      router.replace(
        "https://stirred-warthog-53.accounts.dev/sign-up?redirect_url=http%3A%2F%2Flocalhost%3A3000%2F"
      ); // redirect to sign-in page
    }
  }, [isSignedIn]);

  if (!isSignedIn) {
    return <p>Redirecting to login...</p>;
  }

  return <>{children}</>;
};

export default ProtectedPage;
