'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Wind, Menu, X, User, Home, Info, LogIn } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-50">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <Wind className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
              AirAware
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink href="/" icon={<Home className="w-4 h-4" />}>
              Home
            </NavLink>
            <NavLink href="/about" icon={<Info className="w-4 h-4" />}>
              About
            </NavLink>
            <Link 
              href="/register"
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2.5 rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-0.5 transition-all"
            >
              <User className="w-4 h-4" />
              Sign Up
            </Link>
            <Link 
              href="/login"
              className="flex items-center gap-2 border-2 border-emerald-500 text-emerald-600 px-5 py-2 rounded-xl font-medium hover:bg-emerald-50 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-fadeIn">
            <nav className="flex flex-col gap-2">
              <MobileNavLink href="/" icon={<Home className="w-5 h-5" />} onClick={() => setIsMenuOpen(false)}>
                Home
              </MobileNavLink>
              <MobileNavLink href="/about" icon={<Info className="w-5 h-5" />} onClick={() => setIsMenuOpen(false)}>
                About
              </MobileNavLink>
              <MobileNavLink href="/register" icon={<User className="w-5 h-5" />} onClick={() => setIsMenuOpen(false)}>
                Sign Up
              </MobileNavLink>
              <MobileNavLink href="/login" icon={<LogIn className="w-5 h-5" />} onClick={() => setIsMenuOpen(false)}>
                Login
              </MobileNavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium transition-colors"
    >
      {icon}
      {children}
    </Link>
  )
}

function MobileNavLink({ href, icon, children, onClick }: { href: string; icon: React.ReactNode; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className="flex items-center gap-3 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 px-4 py-3 rounded-xl font-medium transition-all"
    >
      {icon}
      {children}
    </Link>
  )
}
