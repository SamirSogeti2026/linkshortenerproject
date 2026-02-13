import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getUserLinks } from "@/data/links";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const userLinks = await getUserLinks(userId);

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-white mb-8">Dashboard</h1>
        
        {userLinks.length === 0 ? (
          <p className="text-zinc-400">You haven't created any links yet. Start creating one to get started!</p>
        ) : (
          <div className="space-y-4">
            <p className="text-zinc-300 mb-6">You have {userLinks.length} link{userLinks.length !== 1 ? 's' : ''}</p>
            <div className="space-y-3">
              {userLinks.map((link) => (
                <div
                  key={link.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-zinc-500 mb-1">Short Code</p>
                      <p className="text-white font-mono text-lg break-all">{link.shortCode}</p>
                      <p className="text-sm text-zinc-400 mt-2 break-all">{link.url}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <p className="text-sm text-zinc-500">Created</p>
                      <p className="text-zinc-300 text-sm">
                        {new Date(link.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
