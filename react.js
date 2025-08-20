import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Feather,
  Users,
  Shield,
  Briefcase,
  Sparkles,
  Star,
  CheckCircle,
  Rocket,
  GraduationCap,
  Handshake,
  Megaphone,
  Trophy,
  MessageCircle,
  Menu,
  X
} from "lucide-react";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'extra', 'value', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const services = [
    {
      icon: BookOpen,
      title: "Manuscript Review & Polishing",
      description: "Professional editing, proofreading, and feedback to make the author’s book platform-ready.",
      color: "from-yellow-500 to-amber-600"
    },
    {
      icon: Feather,
      title: "Query & Pitch Package",
      description: "Crafting query letters, synopsis, and pitches tailored for different platforms and publishers.",
      color: "from-amber-500 to-orange-600"
    },
    {
      icon: Briefcase,
      title: "Author Branding Kit",
      description: "Personal bio, tagline, social media revamp, and positioning as a marketable author.",
      color: "from-amber-600 to-yellow-700"
    },
    {
      icon: Users,
      title: "Platform Matching",
      description: "Researching the best publishing platforms (Dreame, Webnovel, PocketFM, etc.) for each genre.",
      color: "from-yellow-600 to-amber-700"
    },
    {
      icon: Shield,
      title: "Submission Assistance",
      description: "Helping authors submit in correct format with strong, professional proposals.",
      color: "from-amber-700 to-yellow-800"
    },
    {
      icon: Sparkles,
      title: "Ghostwriting & Co-Writing Support",
      description: "For authors with brilliant ideas but who need help with execution and storytelling.",
      color: "from-yellow-400 to-amber-500"
    }
  ];

  const extraServices = [
    "Beta Reader Network → Trusted readers provide feedback before submission",
    "Book Proposal Packages → Strong proposals especially for non-fiction authors",
    "Cover & Blurb Creation → Eye-catching designs and blurbs that appeal to readers and editors",
    "Trailer & Aesthetic Boards → Visual marketing materials that make your book stand out"
  ];

  const valueServices = [
    "Publishing Workshops / Webinars → Learn how to negotiate, avoid scams, and grow as an author",
    "Negotiation Guidance → Understand contracts, royalties, and protect your rights",
    "Exclusive Author Connections → Building relationships with acquisition editors for smoother signings",
    "Guaranteed Exposure → Featuring authors in FMD socials, newsletters, and promotions",
    "Digital Skills Courses → UI/UX, PayPal setup, Designing, Web Development for beginners"
  ];

  const whatsappNumber = "2349077462284";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-md z-50 border-b border-yellow-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-yellow-500/30">
                <BookOpen className="w-7 h-7 text-black" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                FMD Recruiting
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'extra', 'value', 'contact'].map((id) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-semibold transition-colors duration-200 capitalize ${
                    activeSection === id
                      ? 'text-yellow-400'
                      : 'text-gray-300 hover:text-yellow-300'
                  }`}
                >
                  {id === 'value' ? 'Long-Term Value' : id}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-yellow-400 p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-black/95 backdrop-blur-md rounded-b-lg border-t border-yellow-500/20">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {['home', 'services', 'extra', 'value', 'contact'].map((id) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="block w-full text-left px-3 py-2 text-base font-semibold text-gray-300 hover:text-yellow-300 hover:bg-yellow-500/10 rounded-md transition-colors duration-200"
                  >
                    {id === 'value' ? 'Long-Term Value' : id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/15 px-5 py-3 rounded-full mb-8 border border-yellow-500/30">
            <Star className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-300 font-bold">Author Success Starts Here</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            Transform Your
            <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent"> Writing</span>
            <br />
            Into a <span className="italic">Professional Career</span>
          </h1>

          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            FMD Recruiting helps authors refine their work, build their brand, and get published on top platforms — with long-term support every step of the way.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button
              onClick={() => scrollToSection('services')}
              className="bg-gradient-to-r from-yellow-500 to-amber-600 text-black px-8 py-4 rounded-lg font-bold text-lg hover:from-yellow-400 hover:to-amber-500 transform hover:scale-105 transition-all duration-200 shadow-xl shadow-yellow-500/20"
            >
              Explore Services
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-yellow-500 text-yellow-300 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-500 hover:text-black transition-all duration-200 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-yellow-500/15 px-6 py-3 rounded-full mb-6 border border-yellow-500/30">
              <BookOpen className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-300 font-bold">Core Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Launch Your Author Career
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to go from manuscript to market-ready author
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-black border border-yellow-500/20 rounded-xl p-8 hover:border-yellow-500/50 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className={`w-14 h-14 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-yellow-500/20`}>
                  <service.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 pt-6 border-t border-yellow-500/20 flex items-center">
                  <CheckCircle className="w-5 h-5 text-yellow-400 mr-2" />
                  <span className="text-sm text-yellow-300">Professional Quality</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Boost */}
      <section id="extra" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/70">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-yellow-500/15 px-6 py-3 rounded-full mb-6 border border-yellow-500/30">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-300 font-bold">Extra Boost</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Go Beyond the Basics
            </h2>
            <p className="text-xl text-gray-300">
              Additional tools to make your book stand out
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {extraServices.map((item, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 bg-black border border-yellow-500/20 rounded-xl hover:border-yellow-500/40 transition-all duration-300 group"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-black" />
                </div>
                <p className="text-gray-200 text-lg leading-relaxed group-hover:text-white">
                  {item.split('→')[0]} 
                  <span className="text-yellow-300 font-bold"> → {item.split('→')[1]}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Long-Term Value */}
      <section id="value" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-yellow-500/15 px-6 py-3 rounded-full mb-6 border border-yellow-500/30">
              <Rocket className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-300 font-bold">Long-Term Value</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Sustainable Author Growth
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We don’t just help you publish — we help you grow and thrive
            </p>
          </div>

          <div className="space-y-8">
            {valueServices.map((item, index) => (
              <div
                key={index}
                className="bg-black border border-yellow-500/20 rounded-xl p-8 hover:border-yellow-500/50 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    {index === 0 && <GraduationCap className="w-6 h-6 text-black" />}
                    {index === 1 && <Handshake className="w-6 h-6 text-black" />}
                    {index === 2 && <Users className="w-6 h-6 text-black" />}
                    {index === 3 && <Megaphone className="w-6 h-6 text-black" />}
                    {index === 4 && <Trophy className="w-6 h-6 text-black" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-200 text-lg leading-relaxed group-hover:text-white">
                      {item.split('→')[0]} 
                      <span className="text-yellow-300 font-bold"> → {item.split('→')[1]}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-yellow-500/10 to-amber-600/10 rounded-2xl p-10 border border-yellow-500/20">
              <h3 className="text-3xl font-black text-white mb-6">
                Why Authors Choose FMD
              </h3>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-black" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Expert Guidance</h4>
                  <p className="text-gray-300 mt-2">We know what platforms want</p>
                </div>
                <div>
                  <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-black" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Author-First</h4>
                  <p className="text-gray-300 mt-2">Your voice, your vision, our support</p>
                </div>
                <div>
                  <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Rocket className="w-8 h-8 text-black" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Results-Driven</h4>
                  <p className="text-gray-300 mt-2">Real placements, real growth</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/70">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/15 px-6 py-3 rounded-full mb-6 border border-yellow-500/30">
            <Star className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-300 font-bold">Get Started</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Become a Published Author?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact us today to begin your journey with FMD Recruiting Team
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-yellow-500 to-amber-600 text-black px-10 py-5 rounded-lg font-black text-lg flex items-center justify-center gap-3 hover:from-yellow-400 hover:to-amber-500 transform hover:scale-105 transition-all duration-200 shadow-2xl shadow-yellow-500/30 mx-auto w-fit"
          >
            <MessageCircle className="w-6 h-6" />
            WhatsApp Us Now: +234 907 746 2284
          </a>
          <p className="text-gray-500 mt-6 text-sm">
            We respond fast. Let’s build your author career together.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-500/20 py-10">
        <div className="max-w-6xl mx-auto text-center px-4">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-black" />
            </div>
            <h3 className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              FMD Recruiting
            </h3>
          </div>
          <p className="text-gray-400 mb-4">
            Empowering authors to publish, grow, and succeed
          </p>
          <div className="border-t border-yellow-500/20 pt-6">
            <p className="text-gray-500 text-sm">
              © 2025 FMD Recruiting Team. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;