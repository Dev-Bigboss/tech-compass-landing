"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Code,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  ArrowLeft,
  Clock,
  MessageSquare,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    programme: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Replace these with your EmailJS credentials
      const result = await emailjs.send(
        "service_vlgiuls", 
        "template_qc7j2ga", 
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          programme: formData.programme || "Not specified",
          message: formData.message,
          to_email: "support@techcompass.co.uk",
        },
        "7vYfzU2yz8O1khxdB", 
      );

      console.log("Email sent successfully:", result);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        programme: "",
        message: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err) {
      console.error("Email send error:", err);
      setError(
        "Failed to send message. Please try emailing us directly at support@techcompass.co.uk",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/95 backdrop-blur-lg shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">TechCompass</span>
            </Link>

            <Link
              href="/"
              className="flex items-center space-x-2 text-gray-300 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Get in{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Have questions about our programmes? Want to enrol? We're here to
            help you start your tech journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Email Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
              <a
                href="mailto:support@techcompass.co.uk"
                className="text-cyan-400 hover:text-cyan-300 transition-colors break-all"
              >
                support@techcompass.co.uk
              </a>
              <p className="text-gray-400 text-sm mt-2">
                We typically respond within 24 hours
              </p>
            </div>

            {/* Phone Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
              <p className="text-cyan-400 hover:text-cyan-300 transition-colors">
                +44 (0) 20 XXXX XXXX
              </p>
              <p className="text-gray-400 text-sm mt-2">Mon-Fri, 9am-6pm GMT</p>
            </div>

            {/* Office Hours */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Office Hours
              </h3>
              <div className="space-y-2 text-gray-300 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-cyan-400">9am - 6pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-cyan-400">10am - 2pm</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-400">Closed</span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Location</h3>
              <p className="text-gray-300 text-sm">
                Online & UK-based
                <br />
                Serving students worldwide
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Thank you for contacting us. We'll get back to you within 24
                    hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        Send us a Message
                      </h2>
                      <p className="text-gray-400 text-sm">
                        Fill out the form below and we'll be in touch
                      </p>
                    </div>
                  </div>

                  {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-red-400 text-sm">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                          placeholder="+44 7XXX XXXXXX"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="programme"
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Programme of Interest
                        </label>
                        <select
                          id="programme"
                          name="programme"
                          value={formData.programme}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        >
                          <option value="" className="bg-slate-900">
                            Select a programme
                          </option>
                          <option
                            value="RoboKids (Ages 6-9)"
                            className="bg-slate-900"
                          >
                            RoboKids (Ages 6-9)
                          </option>
                          <option
                            value="RoboKids (Ages 10-13)"
                            className="bg-slate-900"
                          >
                            RoboKids (Ages 10-13)
                          </option>
                          <option
                            value="RoboKids (Ages 14-16)"
                            className="bg-slate-900"
                          >
                            RoboKids (Ages 14-16)
                          </option>
                          <option value="RoboSteer" className="bg-slate-900">
                            RoboSteer (16+)
                          </option>
                          <option
                            value="Company Partnership"
                            className="bg-slate-900"
                          >
                            Company Partnership
                          </option>
                          <option value="Other" className="bg-slate-900">
                            Other
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all resize-none"
                        placeholder="Tell us about your interest in TechCompass..."
                      />
                    </div>

                    <div className="flex items-start space-x-2">
                      <input
                        type="checkbox"
                        id="consent"
                        required
                        className="mt-1 w-4 h-4 bg-white/5 border border-white/10 rounded focus:ring-2 focus:ring-cyan-500"
                      />
                      <label
                        htmlFor="consent"
                        className="text-sm text-gray-400"
                      >
                        I agree to be contacted by TechCompass regarding my
                        inquiry and understand that my data will be processed
                        according to the privacy policy.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center space-x-2 group"
                    >
                      <span>Send Message</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* FAQ Quick Links */}
            <div className="mt-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">
                Quick Questions?
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Link
                  href="/#programmes"
                  className="text-purple-300 hover:text-purple-200 transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>View Programme Details</span>
                </Link>
                <Link
                  href="/#platform"
                  className="text-purple-300 hover:text-purple-200 transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>How the Platform Works</span>
                </Link>
                <Link
                  href="/#careers"
                  className="text-purple-300 hover:text-purple-200 transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Career Pathways</span>
                </Link>
                <Link
                  href="/#enrol"
                  className="text-purple-300 hover:text-purple-200 transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Enrollment Information</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2026 TechCompass. All rights reserved. Building tomorrow's tech
            leaders today.
          </p>
        </div>
      </footer>
    </div>
  );
}
