import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-[#182138] text-white">
      {/* Top bar with phone numbers */}
      <div className="bg-[#0f1729] text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="text-gray-300">Life Science and TIC Staffing Professionals</div>
          <div className="flex space-x-6 text-gray-300">
            <Link href="tel:+442080513900" className="hover:text-white">📞 UK: +44 208 051 3900</Link>
            <Link href="tel:+16178025026" className="hover:text-white">📞 USA: +1 617 802 5026</Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/mdj-logo.png"
              alt="MDJ Partnered Solutions"
              className="h-16 w-auto hover:opacity-90 transition-opacity"
            />
          </Link>

          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-blue-400 transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-400 transition-colors">
              About Us
            </Link>
            <Link href="/services" className="hover:text-blue-400 transition-colors">
              Services
            </Link>
            <Link href="/expertise" className="hover:text-blue-400 transition-colors">
              Life Sciences
            </Link>
            <Link href="/notified-bodies" className="hover:text-blue-400 transition-colors">
              TIC
            </Link>
            <Link href="/jobs" className="hover:text-blue-400 transition-colors">
              Jobs
            </Link>
            <Link href="/contact" className="hover:text-blue-400 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild className="bg-white text-gray-900 border-white hover:bg-gray-100">
              <Link href="/contact?type=hiring">Hire Talent</Link>
            </Button>
            <Button size="sm" asChild className="bg-blue-600 hover:bg-blue-700">
              <Link href="/jobs">Find a Role</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
