import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { GetStartedButton } from "@/components/get-started-button";
import {
  Link2,
  BarChart3,
  Zap,
  Share2,
  QrCode,
  Lock,
} from "lucide-react";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  const features = [
    {
      icon: Link2,
      title: "Shorten URLs Instantly",
      description: "Convert long, complex URLs into short, memorable links in seconds.",
    },
    {
      icon: BarChart3,
      title: "Track Analytics",
      description: "Monitor clicks, traffic sources, and performance metrics in real-time.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized redirects that deliver your audience instantly to their destination.",
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description: "Copy, share, and track your shortened links across all platforms.",
    },
    {
      icon: QrCode,
      title: "Generate QR Codes",
      description: "Create QR codes for your short links for offline marketing campaigns.",
    },
    {
      icon: Lock,
      title: "Secure & Reliable",
      description: "Enterprise-grade security ensures your links stay safe and accessible.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-50">
      {/* Hero Section */}
      <section className="px-6 py-32 sm:py-40 lg:py-48">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-block rounded-full bg-blue-600/10 px-4 py-2">
            <p className="text-sm font-semibold text-blue-400">
              Simplify Your Links
            </p>
          </div>
          
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Turn Long URLs Into <span className="text-blue-400">Powerful Short Links</span>
          </h1>
          
          <p className="mx-auto mb-12 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Create, manage, and analyze your shortened links in one powerful platform. 
            Track every click, understand your audience, and optimize your sharing strategy.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <GetStartedButton />
            <button className="rounded-lg border border-zinc-700 px-8 py-3 font-semibold text-zinc-200 transition-all hover:border-zinc-500 hover:bg-zinc-800/50">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="px-6 py-32 sm:py-40">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold sm:text-5xl">
              Why Choose LinkShortener?
            </h2>
            <p className="text-lg text-zinc-400">
              Everything you need to create and manage your shortened links effectively.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-800/40 to-zinc-800/10 p-8 transition-all hover:border-blue-600/50 hover:bg-gradient-to-br hover:from-zinc-800/60 hover:to-zinc-800/20"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-blue-600/20 p-3">
                    <IconComponent className="h-6 w-6 text-blue-400" />
                  </div>
                  
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-zinc-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-32 sm:py-40">
        <div className="mx-auto max-w-3xl rounded-2xl border border-blue-600/20 bg-gradient-to-r from-blue-600/10 via-blue-600/5 to-blue-600/10 p-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">Ready to Get Started?</h2>
          <p className="mb-8 text-lg text-zinc-300">
            Join thousands of users who are already shortening and tracking their links.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <GetStartedButton />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div>
              <h3 className="text-lg font-bold">LinkShortener</h3>
              <p className="text-sm text-zinc-400">Shorten. Track. Succeed.</p>
            </div>
            <p className="text-sm text-zinc-500">
              © 2026 LinkShortener. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}