"use client"

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-background text-gray-700 dark:text-gray-200 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Mobile Layout */}
        <div className="lg:hidden space-y-6">
          {/* Company Info */}
          <div className="text-center">
            <h3 className="font-bold text-lg mb-3">Punjab Tech</h3>
            <div className="flex justify-center gap-3 mb-4">
              <Link href="https://www.facebook.com/punjabtech" className="hover:opacity-80 transition-opacity">
                <Facebook className="w-6 h-6" />
              </Link>
              <Link href="https://www.instagram.com/punjabtech" className="hover:opacity-80 transition-opacity">
                <Instagram className="w-6 h-6" />
              </Link>
              <Link href="https://www.twitter.com/punjabtech" className="hover:opacity-80 transition-opacity">
                <Twitter className="w-6 h-6" />
              </Link>
              <Link href="https://www.linkedin.com/company/punjabtech" className="hover:opacity-80 transition-opacity">
                <Linkedin className="w-6 h-6" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold text-sm mb-2">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4 text-xs">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/terms-and-conditions" className="hover:underline">Terms and Conditions</Link>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center space-y-2">
            <h4 className="font-semibold text-sm">Contact</h4>
            <div className="text-xs space-y-1">
              <p>📞 +91 78140 02784</p>
              <p>💬 +91 78140 02784</p>
              <p>📧 <Link href="mailto:info@punjabtech.online" className="underline">info@punjabtech.online</Link></p>
            </div>
          </div>

          {/* Office Hours */}
          <div className="text-center">
            <h4 className="font-semibold text-sm mb-2">Office Hours</h4>
            <div className="text-xs space-y-1">
              <p>Mon-Fri: 8:00am - 5:30pm</p>
              <p>Sat-Sun: By appointment</p>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">Punjab Tech</h3>
            <h4 className="font-semibold text-sm mb-2">Office Hours</h4>
            <div className="text-sm space-y-1 mb-4">
              <p>Monday to Friday: 8:00am to 5:30pm</p>
              <p>Saturday & Sunday: By prior arrangement</p>
            </div>
            {/* Social Media */}
            <div className="flex gap-3">
              <Link href="https://www.facebook.com/punjabtech" className="hover:opacity-80 transition-opacity">
                <Facebook className="w-6 h-6" />
              </Link>
              <Link href="https://www.instagram.com/punjabtech" className="hover:opacity-80 transition-opacity">
                <Instagram className="w-6 h-6" />
              </Link>
              <Link href="https://www.twitter.com/punjabtech" className="hover:opacity-80 transition-opacity">
                <Twitter className="w-6 h-6" />
              </Link>
              <Link href="https://www.linkedin.com/company/punjabtech" className="hover:opacity-80 transition-opacity">
                <Linkedin className="w-6 h-6" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:underline">Terms and Conditions</Link></li>
              <li><Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>Phone: +91 78140 02784</p>
              <p>WhatsApp: +91 78140 02784</p>
              <p>Email: <Link href="mailto:info@punjabtech.online" className="underline">info@punjabtech.online</Link></p>
              <p>Address: 23 Elm Crescent, Gladstone, Invercargill, 9810</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-xs lg:text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} Punjab Tech. All rights reserved.
      </div>
    </footer>
  )
}
