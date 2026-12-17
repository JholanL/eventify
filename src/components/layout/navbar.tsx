import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    
    <header className="flex h-14 w-full items-center justify-between border-b border-zinc-200   px-4 sm:px-6">
        <Link href="/">
        <Image src="/Eventify.png" alt="Eventify" width={100} height={50}></Image>
        </Link>
        
      <nav className="flex items-center gap-4 text-sm font-medium text-zinc-600">
        <Link href="/" className="hover:text-zinc-950">Dashboard</Link>
        <Link href="/events" className="hover:text-zinc-950">Manage Events</Link>
      </nav>
    </header>
        
    
    );
}