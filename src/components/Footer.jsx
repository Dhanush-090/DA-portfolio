import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Designed & Built by</span>
            <span className="gradient-text-static font-semibold">Dhanush Ananda</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-slate-600">
            <span>Made with</span>
            <Heart size={14} className="text-red-400 fill-red-400" />
            <span>& lots of ☕</span>
          </div>
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
