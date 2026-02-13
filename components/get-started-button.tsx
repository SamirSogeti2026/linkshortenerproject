"use client";

import { useAuth, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function GetStartedButton() {
  const { isSignedIn } = useAuth();
  const { openSignIn } = useClerk();
  const router = useRouter();

  const handleClick = async () => {
    if (isSignedIn) {
      // Authenticated user: redirect to dashboard
      router.push("/dashboard");
    } else {
      // Unauthenticated user: open Clerk sign-in modal
      await openSignIn({
        afterSignInUrl: "/dashboard",
      });
    }
  };

  return (
    <Button
      onClick={handleClick}
      className="bg-blue-600 hover:bg-blue-700 text-white"
    >
      Get Started
    </Button>
  );
}
