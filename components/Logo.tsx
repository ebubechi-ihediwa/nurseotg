import Link from "next/link";
import { Heart } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-orange-400 flex items-center justify-center shadow-sm">
        <Heart className="w-5 h-5 text-white" fill="white" />
      </div>
      <span className="text-xl font-semibold text-slate-900">
        NurseOTG <span className="text-slate-400 font-normal">health</span>
      </span>
    </Link>
  );
}
