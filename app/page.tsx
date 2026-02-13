import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { GetStartedButton } from "@/components/get-started-button";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-50">
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-32">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            Welcome to LinkShortener
          </h1>
          <p className="max-w-md text-lg text-zinc-400">
            Create short, memorable links and track their performance.
          </p>
        </div>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <GetStartedButton />
        </div>
      </main>
    </div>
  );
}