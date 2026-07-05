import Link from "next/link";

export default function Logo({ withWordmark = true }: { withWordmark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0">
      <div className="w-11 h-11 bg-[#c6ff00] flex flex-col items-center justify-center leading-none px-0.5">
        <span className="text-[8px] font-black text-black tracking-tighter">GHOST</span>
        <span className="text-[8px] font-black text-black tracking-tighter">GUARD</span>
      </div>
      {withWordmark && <span className="font-bold text-lg hidden sm:block">GhostGuard</span>}
    </Link>
  );
}
