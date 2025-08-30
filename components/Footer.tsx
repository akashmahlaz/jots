"use client"

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-background  text-gray-700 dark:text-gray-200 py-8">
      <div className="container mx-auto px-6 max-w-7xl grid md:grid-cols-3 gap-8">
        
        {/* About */}
        <div>
          <h3 className="font-bold text-lg">Jot1ko</h3>
         
          <h4>Office Hours</h4>
            <p className="text-sm mt-4">Monday to Friday: 8:00am to 5:30pm</p>
            <p className="text-sm mt-2">Saturday & Sunday: By prior arrangement</p>
          {/* Social Media */}
          <div className="flex gap-2 mt-4">
            <Link href="https://www.facebook.com/jot1ko">
              <Facebook className="w-8 h-8" />
            </Link>
            <Link href="https://www.instagram.com/jot1ko">
              <Instagram className="w-8 h-8" />
            </Link>
              <Link href="https://www.twitter.com/jot1ko">
                <Twitter className="w-8 h-8" />
              </Link>
              <Link href="https://www.linkedin.com/company/jot1ko">
                <Linkedin className="w-8 h-8" />
              </Link>
          </div>
         
        </div>

        {/*  */}

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-md">Quick Links</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/Terms-and-Conditions">Terms and Conditions</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/career">Career</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-md">Contact</h4>
          <p className="text-sm mt-2">Phone: +64 21 112 1761</p>
          <p className="text-sm">WhatsApp: +91 7814002784</p>
          <p className="text-sm">Email: <Link href="mailto:info@jot1ko.com" className="underline">info@jot1ko.com</Link></p>
          <p className="text-sm mt-2">Address: 23 Elm Crescent, Gladstone, Invercargill, 9810</p>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} Jot1ko. All rights reserved.
      </div>
    </footer>
  )
}
