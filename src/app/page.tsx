"use client";

import { useState, useEffect } from "react";
import {
  Leaf,
  Wrench,
  SprayCanIcon,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  CheckCircle,
  Clock,
  Users,
  Banknote,
  Instagram,
  ChevronDown,
} from "lucide-react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      icon: Leaf,
      title: "Gartenpflege & -gestaltung",
      description:
        "Rasenmähen, Vertikutieren, Neubepflanzung, Hecken- & Baumschnitt, Unkrautentfernung, Laubentfernung - Ihr Garten in besten Händen.",
    },
    {
      icon: Wrench,
      title: "Renovierungen & Sanierungen",
      description:
        "Professionelle Innen- und Außenrenovierungen für Privat und Gewerbe. Wir setzen Ihre Projekte fachgerecht um.",
    },
    {
      icon: SprayCanIcon,
      title: "Reinigung von Privat- & Gewerbeobjekten",
      description:
        "Gehwege, Zufahrten, Wohnanlagen, Außenreinigung - Sauberkeit für Ihre Immobilie.",
    },
  ];

  const trustBadges = [
    {
      icon: CheckCircle,
      title: "Langjährige Erfahrung",
      description: "Kompetenz durch jahrelange Praxis",
    },
    {
      icon: Clock,
      title: "Flexibel & Zuverlässig",
      description: "Wir passen uns Ihren Terminen an",
    },
    {
      icon: Banknote,
      title: "Faire Preise",
      description: "Transparent und ehrlich kalkuliert",
    },
    {
      icon: Users,
      title: "Privat & Gewerbe",
      description: "Service für jeden Bedarf",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-brand-green shadow-lg py-3"
            : "bg-brand-green/90 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                <Leaf className="w-7 h-7 text-brand-green" />
              </div>
              <div>
                <h1 className="text-white font-display text-xl font-bold leading-tight">
                  Professionelle Asllani
                </h1>
                <p className="text-brand-gold text-sm font-body">
                  Garten & Hauspflege
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {[
                { name: "Startseite", id: "hero" },
                { name: "Über uns", id: "about" },
                { name: "Leistungen", id: "services" },
                { name: "Warum wir?", id: "why-us" },
                { name: "Kontakt", id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-white hover:text-brand-gold transition-colors font-body font-medium"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-brand-green-light pt-4">
              {[
                { name: "Startseite", id: "hero" },
                { name: "Über uns", id: "about" },
                { name: "Leistungen", id: "services" },
                { name: "Warum wir?", id: "why-us" },
                { name: "Kontakt", id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-3 text-white hover:text-brand-gold transition-colors font-body"
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center pt-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26, 74, 26, 0.8), rgba(15, 46, 15, 0.92)), url('https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8 animate-fade-in">
            {/* Tagline */}
            <div className="flex items-center justify-center space-x-3">
              <span className="h-px w-12 bg-brand-gold" />
              <p className="text-brand-gold font-body text-lg tracking-widest uppercase">
                Zuverlässig · Gründlich · Flexibel
              </p>
              <span className="h-px w-12 bg-brand-gold" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight max-w-4xl mx-auto">
              Ihr zuverlässiger Partner für{" "}
              <span className="text-brand-gold">Garten & Hauspflege</span> in
              Dortmund
            </h1>

            {/* Description */}
            <p className="text-xl text-white/90 font-body max-w-2xl mx-auto">
              Von der Gartenpflege über Renovierungen bis hin zu Reinigung - wir sind Ihr Ansprechpartner für alle Arbeiten
              rund ums Haus.
            </p>

            {/* CTA Button */}
            <div className="pt-6">
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-brand-green font-body font-bold text-lg rounded-lg transition-all transform hover:scale-105 shadow-xl"
              >
                <Phone className="w-5 h-5 mr-3" />
                Jetzt Kontakt aufnehmen
              </button>
            </div>

            {/* Phone Highlight */}
            <div className="pt-4 pb-8">
              <a
                href="tel:015561843399"
                className="inline-flex items-center text-white hover:text-brand-gold transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-3 group-hover:bg-brand-gold/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-2xl font-body font-semibold">
                  0155 618 43399
                </span>
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-brand-gold/70" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80"
                  alt="Professionelle Gartenarbeit"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green/60 to-transparent" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-brand-gold text-brand-green p-6 rounded-2xl shadow-xl">
                <p className="font-display text-3xl font-bold">4+</p>
                <p className="font-body text-sm">Jahre Erfahrung</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div>
                <p className="text-brand-gold font-body text-sm tracking-widest uppercase mb-3">
                  Über uns
                </p>
                <h2 className="text-4xl font-display font-bold text-brand-green">
                  Professionelle Asllani
                </h2>
              </div>

              <div className="space-y-6 text-lg text-gray-700 font-body">
                <p>
                  Willkommen bei <strong>Professionelle Asllani</strong> - Ihrem
                  zuverlässigen Partner für Garten- und Hauspflege in Dortmund
                  und Umgebung. Mit Leidenschaft und Fachkompetenz kümmern wir
                  uns um Ihr Zuhause und Ihre Außenanlagen.
                </p>
                <p>
                  Unser erfahrenes Team steht Ihnen sowohl für private als auch
                  gewerbliche Projekte zur Verfügung. Wir legen größten Wert auf
                  <strong> Qualität, Pünktlichkeit und Zuverlässigkeit</strong>.
                </p>
              </div>

              {/* Values */}
              <div className="grid grid-cols-3 gap-6 pt-4">
                {["Zuverlässig", "Gründlich", "Flexibel"].map((value) => (
                  <div
                    key={value}
                    className="text-center p-4 bg-brand-green/5 rounded-xl"
                  >
                    <CheckCircle className="w-8 h-8 text-brand-green mx-auto mb-2" />
                    <p className="font-body font-semibold text-brand-green">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Target Audience */}
              <div className="flex flex-wrap gap-4 pt-2">
                <span className="px-4 py-2 bg-brand-green text-white rounded-full font-body text-sm">
                  Privatkunden
                </span>
                <span className="px-4 py-2 bg-brand-green text-white rounded-full font-body text-sm">
                  Gewerbekunden
                </span>
                <span className="px-4 py-2 bg-brand-green text-white rounded-full font-body text-sm">
                  Hausverwaltungen
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-brand-gold font-body text-sm tracking-widest uppercase mb-3">
              Unsere Leistungen
            </p>
            <h2 className="text-4xl font-display font-bold text-brand-green mb-6">
              Umfassende Dienstleistungen für Ihr Zuhause
            </h2>
            <p className="text-lg text-gray-600 font-body">
              Von der Gartenpflege bis zur Metallarbeit - wir bieten Ihnen ein
              breites Spektrum an professionellen Dienstleistungen.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-brand-gold"
              >
                <div className="flex items-start space-x-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-16 h-16 bg-brand-green rounded-xl flex items-center justify-center group-hover:bg-brand-gold transition-colors">
                    <service.icon className="w-8 h-8 text-white group-hover:text-brand-green transition-colors" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-bold text-brand-green mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 font-body leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center px-8 py-4 bg-brand-green hover:bg-brand-green-light text-white font-body font-bold rounded-lg transition-all"
            >
              Kostenloses Angebot anfordern
            </button>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section
        id="why-us"
        className="py-24 bg-brand-green text-white relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-brand-gold font-body text-sm tracking-widest uppercase mb-3">
              Ihre Vorteile
            </p>
            <h2 className="text-4xl font-display font-bold mb-6">
              Warum <span className="text-brand-gold">Professionelle Asllani</span>?
            </h2>
            <p className="text-lg text-white/80 font-body">
              Vertrauen Sie auf unsere Expertise und unser Engagement für Ihre
              Zufriedenheit.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <div
                key={badge.title}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-brand-gold rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <badge.icon className="w-10 h-10 text-brand-green" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">
                  {badge.title}
                </h3>
                <p className="text-white/70 font-body">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-brand-gold font-body text-sm tracking-widest uppercase mb-3">
              Kontakt
            </p>
            <h2 className="text-4xl font-display font-bold text-brand-green mb-6">
              Sprechen Sie uns an
            </h2>
            <p className="text-lg text-gray-600 font-body">
              Wir freuen uns auf Ihre Anfrage. Kontaktieren Sie uns für ein
              unverbindliches Angebot.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              {/* Phone - Prominent */}
              <div className="bg-brand-green text-white rounded-2xl p-8 shadow-xl">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-8 h-8 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-brand-gold font-body text-sm uppercase tracking-wider mb-1">
                      Rufen Sie uns an
                    </p>
                    <a
                      href="tel:015561843399"
                      className="text-3xl font-display font-bold hover:text-brand-gold transition-colors"
                    >
                      0155 618 43399
                    </a>
                  </div>
                </div>
              </div>

              {/* Other Contact Methods */}
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Email */}
                <a
                  href="mailto:asllanigartenhauspflegede@gmail.com"
                  className="flex items-start p-6 bg-gray-50 rounded-xl hover:bg-brand-green/5 transition-colors group"
                >
                  <div className="w-12 h-12 bg-brand-green rounded-lg flex items-center justify-center flex-shrink-0 mr-4 group-hover:bg-brand-gold transition-colors">
                    <Mail className="w-6 h-6 text-white group-hover:text-brand-green transition-colors" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-brand-green mb-1">
                      E-Mail
                    </p>
                    <p className="text-gray-600 font-body text-sm break-all">
                      asllanigartenhauspflegede@gmail.com
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start p-6 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-brand-green rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-body font-semibold text-brand-green mb-1">
                      Standort
                    </p>
                    <p className="text-gray-600 font-body text-sm">Dortmund</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="font-body font-semibold text-brand-green mb-4">
                  Folgen Sie uns
                </p>
                <div className="flex space-x-4">
                  <a
                    href="https://www.instagram.com/garten_hauspflege.de?igsh=a2l2MXpzd21lZDN4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                  >
                    <Instagram className="w-7 h-7 text-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form Alternative - Info Card */}
            <div className="bg-gradient-to-br from-brand-green to-brand-green-dark rounded-2xl p-10 text-white shadow-2xl">
              <h3 className="text-2xl font-display font-bold mb-6">
                Bereit für Ihr Projekt?
              </h3>
              <p className="text-white/80 font-body mb-8 leading-relaxed">
                Kontaktieren Sie uns telefonisch oder per E-Mail. Wir
                besprechen gerne Ihr Anliegen und erstellen Ihnen ein
                unverbindliches Angebot.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Kostenlose Beratung",
                  "Unverbindliches Angebot",
                  "Flexible Terminvereinbarung",
                  "Schnelle Reaktionszeit",
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-brand-gold flex-shrink-0" />
                    <span className="font-body">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="tel:015561843399"
                className="inline-flex items-center justify-center w-full px-8 py-4 bg-brand-gold hover:bg-brand-gold-light text-brand-green font-body font-bold text-lg rounded-lg transition-all"
              >
                <Phone className="w-5 h-5 mr-3" />
                Jetzt anrufen
              </a>

              <p className="text-center text-white/60 font-body text-sm mt-6">
                www.asllani-garten.de
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-green-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                  <Leaf className="w-7 h-7 text-brand-green" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-bold">
                    Professionelle Asllani
                  </h4>
                  <p className="text-brand-gold text-sm font-body">
                    Garten & Hauspflege
                  </p>
                </div>
              </div>
              <p className="text-white/70 font-body mb-6 max-w-md">
                Ihr zuverlässiger Partner für Gartenpflege, Renovierungen,
                Reinigung in Dortmund. Wir stehen für
                Qualität, Zuverlässigkeit und faire Preise.
              </p>
              <p className="text-brand-gold font-body font-semibold">
                Zuverlässig · Gründlich · Flexibel
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h5 className="font-display text-lg font-bold mb-6">
                Navigation
              </h5>
              <ul className="space-y-3 font-body">
                {[
                  { name: "Startseite", id: "hero" },
                  { name: "Über uns", id: "about" },
                  { name: "Leistungen", id: "services" },
                  { name: "Warum wir?", id: "why-us" },
                  { name: "Kontakt", id: "contact" },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-white/70 hover:text-brand-gold transition-colors"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5 className="font-display text-lg font-bold mb-6">Kontakt</h5>
              <ul className="space-y-4 font-body">
                <li>
                  <a
                    href="tel:015561843399"
                    className="flex items-center space-x-3 text-white/70 hover:text-brand-gold transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>0155 618 43399</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:asllanigartenhauspflegede@gmail.com"
                    className="flex items-center space-x-3 text-white/70 hover:text-brand-gold transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span className="text-sm">asllanigartenhauspflegede@gmail.com</span>
                  </a>
                </li>
                <li className="flex items-center space-x-3 text-white/70">
                  <MapPin className="w-5 h-5" />
                  <span>Dortmund</span>
                </li>
              </ul>

              {/* Social */}
              <div className="flex space-x-4 mt-6">
                <a
                  href="https://www.instagram.com/garten_hauspflege.de?igsh=a2l2MXpzd21lZDN4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-brand-gold hover:text-brand-green transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/50 font-body text-sm">
              © 2026 Professionelle Asllani. Alle Rechte vorbehalten.
            </p>
            <p className="text-white/50 font-body text-sm mt-4 md:mt-0">
              www.asllani-garten.de
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
