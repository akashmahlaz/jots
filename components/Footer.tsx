"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200 py-8">
      <div className="container mx-auto px-6 max-w-7xl grid md:grid-cols-3 gap-8">
        
        {/* About */}
        <div>
          <h3 className="font-bold text-lg">YourCompany</h3>
          <p className="text-sm mt-2">
            Delivering enterprise-grade digital solutions from scalable web applications to AI-powered platforms.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-md">Quick Links</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-md">Contact</h4>
          <p className="text-sm mt-2">Phone: +64 21 112 1761</p>
          <p className="text-sm">WhatsApp: +91 7814002784</p>
          <p className="text-sm">Email: <Link href="mailto:contact@yourcompany.com" className="underline">contact@yourcompany.com</Link></p>
          <p className="text-sm mt-2">Address: 23 Elm Crescent, Gladstone, Invercargill, 9810</p>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} YourCompany. All rights reserved.
      </div>
    </footer>
  )
}
