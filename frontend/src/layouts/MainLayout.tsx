import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary-200 selection:text-primary-900 bg-background text-slate-900">
      <Navbar />
      <main className="flex-1 flex flex-col relative">
        <Outlet />
      </main>
      <footer className="py-6 text-center text-slate-500 text-sm border-t border-slate-200/50">
        <p>© {new Date().getFullYear()} MedConnect-AI. All rights reserved.</p>
        <p className="mt-1 text-xs text-slate-400">Not for actual medical diagnostic use.</p>
      </footer>
    </div>
  );
}
