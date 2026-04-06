import { WorkspaceDesigner } from "@/components/workspace/WorkspaceDesigner";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-zinc-200">
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-zinc-900">Desent.</div>
          <p className="text-sm text-zinc-500 hidden sm:block">Hardware Subscription Made Simple.</p>
        </div>
      </header>

      <main className="w-full flex-1 px-4 py-8 sm:px-6 md:py-16">
        <WorkspaceDesigner />
      </main>

      <footer className="w-full border-t border-zinc-200 mt-20 py-8 bg-zinc-100 text-center text-sm text-zinc-500">
        <p>&copy; 2026 Desent. All rights reserved.</p>
      </footer>
    </div>
  );
}
