'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Bell } from 'lucide-react';

const navLinks = [
  { href: '/matching', label: '인력 매칭' },
  { href: '/equipment', label: '장비 거래' },
  { href: '/community', label: '커뮤니티' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-700 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-blue-200">T</div>
            <span className="font-extrabold text-gray-900 text-lg tracking-tight">Techdam</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <Link href="/login" className="px-4 py-2 text-gray-600 hover:text-gray-900 font-semibold text-sm hover:bg-gray-50 rounded-xl transition-colors">
              로그인
            </Link>
            <Link href="/signup" className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm shadow-blue-200 transition-colors">
              회원가입
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-gray-500 hover:text-gray-700 rounded-xl hover:bg-gray-50" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-2 shadow-lg">
          {navLinks.map(link => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="border-t border-gray-100 pt-3 mt-1 flex flex-col gap-2">
            <Link href="/login" className="px-4 py-2.5 text-gray-700 font-semibold text-sm hover:bg-gray-50 rounded-xl" onClick={() => setMenuOpen(false)}>로그인</Link>
            <Link href="/signup" className="bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold text-center" onClick={() => setMenuOpen(false)}>회원가입</Link>
          </div>
        </div>
      )}
    </header>
  );
}
