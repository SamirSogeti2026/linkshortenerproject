"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function GetStartedButton() {
  return (
    <Link href="/dashboard">
      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
        Get Started
      </Button>
    </Link>
  );
}
