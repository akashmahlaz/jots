"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Phone, Mail, MapPin, Copy, Check, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import { toast } from "sonner";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    subject: "",
    message: "",
    newsletter: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, service: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, newsletter: checked }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Message Sent!", {
          description:
            "Thank you for reaching out. We'll get back to you soon.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          subject: "",
          message: "",
          newsletter: false,
        });
      } else {
        const errorData = await response.json();
        toast.error("Error", {
          description:
            errorData.message || "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      toast.error("Error", {
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-20 bg-gradient-to-r from-red-600 via-amber-500 to-amber-700 text-white">
        <div className="container mx-auto text-center max-w-3xl px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Contact Us
          </motion.h1>
          <p className="opacity-90 text-lg">
            We’re here to help. Reach us via phone, WhatsApp, email, or by
            filling out the form below. Our team responds within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 px-6 max-w-6xl">
          {/* Contact Form */}
          <Card className="shadow-xl border border-muted">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">
                Send Us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    name="name"
                    placeholder="Full Name *"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address *"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  <Select
                    name="service"
                    onValueChange={handleSelectChange}
                    value={formData.service}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Topic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web">Website Development</SelectItem>
                      <SelectItem value="app">
                        Mobile App Development
                      </SelectItem>
                      <SelectItem value="seo">SEO & Marketing</SelectItem>
                      <SelectItem value="support">
                        Support & Maintenance
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Input
                  name="subject"
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                />
                <Textarea
                  name="message"
                  placeholder="Your Message *"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                />
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="newsletter"
                    checked={formData.newsletter}
                    onCheckedChange={handleCheckboxChange}
                  />
                  <label
                    htmlFor="newsletter"
                    className="text-sm text-muted-foreground"
                  >
                    Subscribe to our newsletter
                  </label>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Phone */}
            <Card className="hover:shadow-md transition-all border border-muted">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-indigo-600 mt-1" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-muted-foreground">+64 21 112 1761</p>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy("+64 21 112 1761")}
                  className="text-muted-foreground"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </CardContent>
            </Card>

            {/* WhatsApp */}
            <Card className="hover:shadow-md transition-all border border-muted">
              <CardContent className="flex items-start gap-4 p-6">
                <MessageCircle className="w-5 h-5 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold">WhatsApp</h3>
                  <a
                    href="https://wa.me/917814002784"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    +91 7814002784
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Email */}
            <Card className="hover:shadow-md transition-all border border-muted">
              <CardContent className="flex items-start gap-4 p-6">
                <Mail className="w-5 h-5 text-indigo-600 mt-1" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a
                    href="mailto:info@jot1ko.com"
                    className="text-indigo-600 hover:underline"
                  >
                    info@jot1ko.com
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="hover:shadow-md transition-all border border-muted">
              <CardContent className="flex items-start gap-4 p-6">
                <MapPin className="w-5 h-5 text-indigo-600 mt-1" />
                <div>
                  <h3 className="font-semibold">Registered Office</h3>
                  <p className="text-muted-foreground">
                    Care of Simranjit Kaut Bhatti <br />
                    23 Elm Crescent, Gladstone, Invercargill, 9810
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Company Details */}
            <Card className="hover:shadow-md transition-all border border-muted">
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><strong>Company No:</strong> 9303224</li>
                  <li><strong>NZBN:</strong> 9429052551178</li>
                  <li><strong>Status:</strong> Registered</li>
                  <li><strong>Date Registered:</strong> January 6, 2025</li>
                  <li><strong>Entity Type:</strong> NZ Limited Company</li>
                  <li><strong>Annual Return:</strong> March</li>
                  <li>
                    <a
                      href="https://companiesregister.companiesoffice.govt.nz/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:underline"
                    >
                      Companies Office: View
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4842.798030881393!2d168.350833!3d-46.417500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0aa96637c5a87d%3A0x500ef868479a0a0!2sGladstone%2C%20Invercargill%209810%2C%20New%20Zealand!5e0!3m2!1sen!2snz!4v1700000000000!5m2!1sen!2snz"
          width="100%"
          height="100%"
          allowFullScreen
          loading="lazy"
          className="border-0 rounded-4xl w-full h-full"
        ></iframe>
      </section>
     <Footer/>
    </div>
   
  )
}
