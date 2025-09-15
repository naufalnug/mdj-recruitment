import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">MDJ Partnered Solutions Ltd</h4>
            <p className="text-gray-300 mb-4">
              Connecting world-class talent with leading biotech, pharmaceutical, medical device,
              testing, certification and inspection companies across the globe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/expertise" className="hover:text-white transition-colors">Life Sciences</Link></li>
              <li><Link href="/notified-bodies" className="hover:text-white transition-colors">TIC</Link></li>
              <li><Link href="/jobs" className="hover:text-white transition-colors">Jobs</Link></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <div>
                  <div><a href="tel:+442080513900" className="hover:text-white transition-colors">UK: +44 208 051 3900</a></div>
                  <div><a href="tel:+16178025026" className="hover:text-white transition-colors">USA: +1 617 802 5026</a></div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <div>
                  <div><a href="mailto:Martin@mdj-ltd.com" className="hover:text-white transition-colors">Martin@mdj-ltd.com</a></div>
                  <div><a href="mailto:Jamie@mdj-ltd.com" className="hover:text-white transition-colors">Jamie@mdj-ltd.com</a></div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <div>
                  <div>London, UK</div>
                  <div>Boston, USA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2025 MDJ Partnered Solutions Ltd. All rights reserved.
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-gray-400 hover:text-white text-sm transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
