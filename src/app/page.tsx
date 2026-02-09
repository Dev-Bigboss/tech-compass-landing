"use client";

import { useState, useEffect } from "react";
import {
  Code,
  Rocket,
  Brain,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp,
  BookOpen,
  Briefcase,
  Sparkles,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

export default function TechCompassLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-950/95 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <Code className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">TechCompass</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#about"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                About
              </a>
              <a
                href="#programmes"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Programmes
              </a>
              <a
                href="#platform"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Platform
              </a>
              <a
                href="#careers"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Careers
              </a>
              <a
                href="#enrol"
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Enrol Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-lg border-t border-slate-800">
            <div className="px-4 py-6 space-y-4">
              <a
                href="#about"
                className="block text-gray-300 hover:text-cyan-400 transition-colors"
              >
                About
              </a>
              <a
                href="#programmes"
                className="block text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Programmes
              </a>
              <a
                href="#platform"
                className="block text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Platform
              </a>
              <a
                href="#careers"
                className="block text-gray-300 hover:text-cyan-400 transition-colors"
              >
                Careers
              </a>
              <a
                href="#enrol"
                className="block px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg text-center"
              >
                Enrol Now
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm font-medium">
                Building Tomorrow's Tech Leaders
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              From Foundations to
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Future-Ready Careers
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              We don't chase trends — We build foundations that secure the
              future. At TechCompass, learning is about doing the work
              repeatedly until the skill becomes second nature.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#programmes"
                className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center space-x-2"
              >
                <span>Explore Programmes</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#platform"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all"
              >
                See How It Works
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
              {[
                { number: "12", label: "Month Programme", icon: BookOpen },
                { number: "100%", label: "Hands-On Learning", icon: Code },
                { number: "6+", label: "Career Tracks", icon: TrendingUp },
                { number: "95%", label: "Job Placement", icon: Briefcase },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all"
                >
                  <stat.icon className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <a href="#about" className="inline-block animate-bounce">
            <ChevronDown className="w-8 h-8 text-cyan-400" />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Why TechCompass?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We Learn by Doing — Until You Master It
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Our Philosophy
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Computing evolved from Mathematics → Statistics → Computing →
                  Modern Specialisations.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  At TechCompass, learning is not about watching videos or
                  passing one-off quizzes. It is about doing the work
                  repeatedly, just like in a real workplace, until the skill
                  becomes second nature.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <CheckCircle className="w-8 h-8 text-green-400 mb-3" />
                  <h4 className="text-white font-semibold mb-2">
                    Real-World Projects
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Build actual solutions, not toy examples
                  </p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                  <CheckCircle className="w-8 h-8 text-green-400 mb-3" />
                  <h4 className="text-white font-semibold mb-2">
                    Expert Mentorship
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Guided by industry professionals
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: Brain,
                  title: "Strong Foundations",
                  desc: "Master the fundamentals that power all modern tech",
                },
                {
                  icon: Code,
                  title: "Practical Skills",
                  desc: "Write real code that solves real problems",
                },
                {
                  icon: TrendingUp,
                  title: "Career-Focused",
                  desc: "Every lesson builds toward employment",
                },
                {
                  icon: Users,
                  title: "Community Support",
                  desc: "Learn alongside motivated peers",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Section */}
      <section id="programmes" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Our Programmes
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tailored pathways for every age and ambition
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* RoboKids */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-8 hover:shadow-2xl hover:shadow-purple-500/20 transition-all">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">RoboKids</h3>
                  <p className="text-purple-300">Ages 6–16</p>
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Build computational thinking from an early age with
                age-appropriate learning tracks designed to spark curiosity and
                develop problem-solving skills.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span>Ages 6–9: Foundation Building</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span>Ages 10–13: Core Development</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span>Ages 14–16: Advanced Preparation</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span>Parent Dashboard for Progress Tracking</span>
                </div>
              </div>

              <a
                href="#enrol"
                className="block w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                Learn More About RoboKids
              </a>
            </div>

            {/* RoboSteer */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">RoboSteer</h3>
                  <p className="text-cyan-300">Ages 16+</p>
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                From Foundations to Specialisation — Engineering Tomorrow's Tech
                Professionals through a comprehensive 12-month intensive
                programme.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span>Months 1–3: Core Foundations</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span>Months 4–6: Programming Mastery</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span>Months 7–9: Track Specialisation</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span>Months 10–12: Career Readiness</span>
                </div>
              </div>

              <a
                href="#robosteer"
                className="block w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold text-center hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                Explore RoboSteer Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RoboSteer Detailed Timeline */}
      <section
        id="robosteer"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              RoboSteer Journey
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your 12-month transformation into a tech professional
            </p>
          </div>

          <div className="space-y-8">
            {/* Phase 1 */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
              <div className="flex items-start space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-white">1-3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Core Foundations
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white/5 rounded-lg p-4 border border-green-500/30">
                      <div className="text-green-400 font-semibold mb-2">
                        Month 1
                      </div>
                      <div className="text-gray-300">
                        Mathematics for Computing
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-green-500/30">
                      <div className="text-green-400 font-semibold mb-2">
                        Month 2
                      </div>
                      <div className="text-gray-300">
                        Statistics & Probability
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4 border border-green-500/30">
                      <div className="text-green-400 font-semibold mb-2">
                        Month 3
                      </div>
                      <div className="text-gray-300">
                        Computing Fundamentals
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-green-400">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">
                      Outcome: Strong analytical mindset
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
              <div className="flex items-start space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-white">4-6</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Programming Foundations
                  </h3>
                  <p className="text-gray-300 mb-4">
                    Languages aligned with future tracks
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {[
                      "Python",
                      "C Family",
                      "HTML/CSS",
                      "JavaScript",
                      "SQL",
                    ].map((lang) => (
                      <div
                        key={lang}
                        className="bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-2 text-center"
                      >
                        <span className="text-blue-300 font-medium">
                          {lang}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center space-x-2 text-blue-400">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">
                      Outcome: Ability to build and reason with code
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
              <div className="flex items-start space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-white">7-9</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Track Specialisation
                  </h3>
                  <p className="text-gray-300 mb-4">Choose your career path</p>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    {[
                      "Data Science",
                      "Machine Learning & AI",
                      "Frontend Development",
                      "Full-stack Development",
                      "Software Developer",
                      "Cybersecurity",
                    ].map((track) => (
                      <div
                        key={track}
                        className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4"
                      >
                        <div className="flex items-center space-x-2">
                          <Code className="w-5 h-5 text-purple-400" />
                          <span className="text-purple-300 font-medium">
                            {track}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center space-x-2 text-purple-400">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">
                      Outcome: Industry-relevant technical depth
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 4 */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
              <div className="flex items-start space-x-6">
                <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-white">10-12</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Career Readiness
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                      <CheckCircle className="w-6 h-6 text-cyan-400 mb-2" />
                      <div className="text-white font-semibold mb-1">
                        CV & Portfolio Building
                      </div>
                      <div className="text-gray-400 text-sm">
                        Showcase your projects professionally
                      </div>
                    </div>
                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                      <CheckCircle className="w-6 h-6 text-cyan-400 mb-2" />
                      <div className="text-white font-semibold mb-1">
                        Interview Preparation
                      </div>
                      <div className="text-gray-400 text-sm">
                        Master technical and behavioral interviews
                      </div>
                    </div>
                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                      <CheckCircle className="w-6 h-6 text-cyan-400 mb-2" />
                      <div className="text-white font-semibold mb-1">
                        Technical Assessments
                      </div>
                      <div className="text-gray-400 text-sm">
                        Ace coding challenges and system design
                      </div>
                    </div>
                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                      <CheckCircle className="w-6 h-6 text-cyan-400 mb-2" />
                      <div className="text-white font-semibold mb-1">
                        Job Search Strategy
                      </div>
                      <div className="text-gray-400 text-sm">
                        Navigate the job market with mentorship
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-cyan-400">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">
                      Outcome: Employable, confident graduates
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Section */}
      <section id="platform" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Our Learning Platform
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Powered by Moodle LMS — Industry-standard learning management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "Comprehensive Content",
                desc: "Video lessons, interactive projects, and hands-on assessments",
              },
              {
                icon: TrendingUp,
                title: "Progress Tracking",
                desc: "Real-time dashboards showing your journey and achievements",
              },
              {
                icon: Award,
                title: "Certifications",
                desc: "Industry-recognized certificates upon completion",
              },
              {
                icon: Users,
                title: "Parent Access",
                desc: "RoboKids parents can monitor progress and engagement",
              },
              {
                icon: Brain,
                title: "Adaptive Learning",
                desc: "Content adjusts to your pace and learning style",
              },
              {
                icon: Briefcase,
                title: "Career Tools",
                desc: "Portfolio builder, resume tools, and job board access",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section
        id="careers"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Career Pathways
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every track leads to real employment opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Frontend Developer",
                demand: "High Demand",
                salary: "£30-60k",
              },
              {
                title: "Full-stack Developer",
                demand: "Very High",
                salary: "£35-70k",
              },
              {
                title: "Data Analyst",
                demand: "High Demand",
                salary: "£30-55k",
              },
              {
                title: "Data Scientist",
                demand: "Very High",
                salary: "£40-80k",
              },
              { title: "ML Engineer", demand: "Extreme", salary: "£50-100k" },
              {
                title: "Software Developer",
                demand: "Very High",
                salary: "£35-75k",
              },
            ].map((career, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {career.title}
                  </h3>
                  <Star className="w-5 h-5 text-yellow-400" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Market Demand</span>
                    <span className="text-cyan-400 font-semibold text-sm">
                      {career.demand}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">
                      Salary Range (UK)
                    </span>
                    <span className="text-green-400 font-semibold text-sm">
                      {career.salary}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8">
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">
                  Talent Hub for Companies
                </h3>
                <p className="text-gray-300 mb-4">
                  Partner with us to access our pipeline of skilled, job-ready
                  graduates
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center space-x-2 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span>Skills-based talent matching</span>
                  </li>
                  <li className="flex items-center space-x-2 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span>Internship and placement pipeline</span>
                  </li>
                  <li className="flex items-center space-x-2 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span>Pre-vetted candidates with verified portfolios</span>
                  </li>
                </ul>
                <a
                  href="/contact"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-300">
              Hear from our students, parents, and hiring partners
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Parent - RoboKids",
                text: "My 10-year-old daughter went from gaming to coding her own games. The progress dashboard keeps me informed and involved.",
                rating: 5,
              },
              {
                name: "Marcus Chen",
                role: "RoboSteer Graduate - Full-stack Dev",
                text: "Landed my first job before completing the programme. The real-world projects made all the difference in interviews.",
                rating: 5,
              },
              {
                name: "Tech Innovations Ltd",
                role: "Hiring Partner",
                text: "TechCompass graduates arrive with practical skills and professional portfolios. They hit the ground running.",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="text-white font-semibold">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="enrol"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-600 to-blue-700"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Join thousands of students building their tech careers with
            TechCompass
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="/contact"
              className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-all flex items-center space-x-2"
            >
              <span>Enrol Now</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#platform"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all"
            >
              Schedule a Demo
            </a>
          </div>

          <div className="flex items-center justify-center space-x-8 text-cyan-100">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Flexible Payment Plans</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>No Prerequisites</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">
                  TechCompass
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Building foundations that secure the future
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Programmes</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a
                    href="#programmes"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    RoboKids
                  </a>
                </li>
                <li>
                  <a
                    href="#robosteer"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    RoboSteer
                  </a>
                </li>
                <li>
                  <a
                    href="#careers"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    Career Tracks
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a
                    href="#platform"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    Learning Platform
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-cyan-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              © 2026 TechCompass. All rights reserved. Building tomorrow's tech
              leaders today.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
