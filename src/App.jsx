import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  UserCheck, 
  ConciergeBell, 
  Video, 
  Car, 
  Key, 
  HardHat, 
  Building, 
  GraduationCap, 
  Hospital, 
  ShoppingCart, 
  Factory, 
  Bed, 
  Home, 
  Landmark, 
  Sun, 
  Moon, 
  Phone, 
  Mail, 
  MapPin,
  Menu,
  X,
  ArrowRight,
  Star,
  CheckCircle,
  Zap
} from 'lucide-react';

function App() {
  // ============== STATE MANAGEMENT ==============
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  // ============== EFFECTS ==============
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // ============== HEADER COMPONENT ==============
  const Header = () => (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrollY > 50 
        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-orange-200/20 dark:border-orange-800/20' 
        : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex flex-col relative group">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              JAMES.
            </h1>
            <p className="text-sm text-orange-600 dark:text-orange-400 -mt-1 font-medium">Security/Concierge</p>
            <div className="absolute -inset-2 bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </div>
          
          {/* Navigation Links - Desktop */}
          <ul className="hidden md:flex items-center space-x-8">
            {['Home', 'Services', 'Sectors', 'About', 'Contact'].map((item, index) => (
              <li key={index}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className="relative text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors duration-300 py-2 px-1 group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              </li>
            ))}
          </ul>
          
          {/* Right Side Controls */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button 
              className="p-2 rounded-xl bg-gradient-to-r from-orange-100 to-orange-200 dark:from-gray-800 dark:to-gray-700 text-orange-600 dark:text-orange-400 hover:from-orange-200 hover:to-orange-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              onClick={toggleTheme}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-xl bg-gradient-to-r from-orange-100 to-orange-200 dark:from-gray-800 dark:to-gray-700 text-orange-600 dark:text-orange-400 hover:from-orange-200 hover:to-orange-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-b-xl border-t border-orange-200/20 dark:border-orange-800/20">
            {['Home', 'Services', 'Sectors', 'About', 'Contact'].map((item, index) => (
              <a 
                key={index}
                href={`#${item.toLowerCase()}`} 
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-gray-800 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );

  // ============== HERO SECTION COMPONENT ==============
  const Hero = () => (
    <section id="home" className="pt-16 min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-orange-400/20 to-orange-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-orange-300/10 to-amber-300/10 rounded-full blur-2xl animate-bounce"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Hero Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-gray-800 dark:to-gray-700 rounded-full text-orange-700 dark:text-orange-300 text-sm font-medium shadow-lg">
              <Zap size={16} className="mr-2" />
              Premium Security Solutions
            </div>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Professional 
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Security & Concierge
              </span>
              <br />
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-lg">
              Trusted by businesses across multiple sectors, we provide comprehensive 
              security solutions and premium concierge services tailored to your needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl font-semibold transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
              >
                Get Quote
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="group px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-orange-500 text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white rounded-xl font-semibold transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Our Services
              </a>
            </div>
          </div>
          
          {/* Hero Visual Elements */}
          <div className="relative">
            {/* Floating Security Card */}
            <div className="absolute top-10 right-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-orange-200/50 dark:border-orange-800/50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-float">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl">
                  <Shield size={24} className="text-white" />
                </div>
                <div>
                  <span className="text-gray-900 dark:text-white font-semibold block">24/7 Security</span>
                  <span className="text-orange-600 dark:text-orange-400 text-sm">Always Protected</span>
                </div>
              </div>
            </div>
            
            {/* Floating Service Card */}
            <div className="absolute bottom-20 left-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-orange-200/50 dark:border-orange-800/50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-float delay-1000">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl">
                  <ConciergeBell size={24} className="text-white" />
                </div>
                <div>
                  <span className="text-gray-900 dark:text-white font-semibold block">Premium Service</span>
                  <span className="text-orange-600 dark:text-orange-400 text-sm">Excellence Guaranteed</span>
                </div>
              </div>
            </div>
            
            {/* Stats Card */}
            <div className="absolute top-1/2 right-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-orange-200/50 dark:border-orange-800/50 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-float delay-500">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">500+</div>
                <div className="text-gray-600 dark:text-gray-300 text-sm font-medium">Happy Clients</div>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-orange-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Large Background Element */}
            <div className="w-96 h-96 bg-gradient-to-r from-orange-400/20 to-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );

  // ============== SERVICES SECTION COMPONENT ==============
  const Services = () => {
    const services = [
      {
        icon: UserCheck,
        title: "Manned Guarding",
        description: "Professional security personnel providing round-the-clock protection and peace of mind for your premises.",
        features: ["24/7 Coverage", "Trained Professionals", "Emergency Response"]
      },
      {
        icon: ConciergeBell,
        title: "Concierge Services",
        description: "Premium front-of-house services including reception, visitor management, and customer assistance.",
        features: ["Reception Services", "Visitor Management", "Customer Support"]
      },
      {
        icon: Video,
        title: "CCTV & Monitoring",
        description: "Advanced surveillance systems with 24/7 monitoring and rapid response capabilities.",
        features: ["HD Surveillance", "Real-time Monitoring", "Cloud Storage"]
      },
      {
        icon: Car,
        title: "Mobile Patrols",
        description: "Regular security patrols and rapid response services covering multiple locations efficiently.",
        features: ["GPS Tracking", "Scheduled Patrols", "Incident Reports"]
      },
      {
        icon: Key,
        title: "Access Control",
        description: "Sophisticated entry systems and keyholding services ensuring authorized access only.",
        features: ["Biometric Systems", "Key Management", "Entry Logs"]
      },
      {
        icon: HardHat,
        title: "Construction Security",
        description: "Specialized security solutions for construction sites, protecting assets and ensuring safety compliance.",
        features: ["Site Protection", "Asset Security", "Safety Compliance"]
      }
    ];

    return (
      <section id="services" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 to-amber-50/50 dark:from-gray-800/20 dark:to-gray-900/20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-gray-800 dark:to-gray-700 rounded-full text-orange-700 dark:text-orange-300 text-sm font-medium shadow-lg mb-6">
              <Shield size={16} className="mr-2" />
              Our Expertise
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Comprehensive Security
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Solutions
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We offer comprehensive security and concierge solutions designed to meet the unique needs of your business with cutting-edge technology and expert personnel.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100 dark:border-gray-700 hover:border-orange-200 dark:hover:border-orange-800"
                onMouseEnter={() => setActiveService(index)}
                onMouseLeave={() => setActiveService(0)}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <service.icon size={28} className="text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <CheckCircle size={16} className="text-orange-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <button className="text-orange-600 dark:text-orange-400 font-semibold hover:text-orange-700 dark:hover:text-orange-300 transition-colors group/btn">
                      Learn More 
                      <ArrowRight size={16} className="inline ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // ============== SECTORS SECTION COMPONENT ==============
  const Sectors = () => {
    const sectors = [
      { icon: Building, name: "Corporate", description: "Office buildings and business centers" },
      { icon: GraduationCap, name: "Education", description: "Schools, universities, and campuses" },
      { icon: Hospital, name: "Healthcare", description: "Hospitals and medical facilities" },
      { icon: ShoppingCart, name: "Retail", description: "Shopping centers and stores" },
      { icon: Factory, name: "Industrial", description: "Manufacturing and warehouses" },
      { icon: Bed, name: "Hospitality", description: "Hotels and entertainment venues" },
      { icon: Home, name: "Residential", description: "Apartment complexes and housing" },
      { icon: Landmark, name: "Government", description: "Public buildings and facilities" }
    ];

    return (
      <section id="sectors" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, #f97316 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-gray-800 dark:to-gray-700 rounded-full text-orange-700 dark:text-orange-300 text-sm font-medium shadow-lg mb-6">
              <Building size={16} className="mr-2" />
              Industries We Serve
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Trusted Across
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                All Sectors
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our expertise spans across diverse industries, providing tailored security solutions for each sector's unique requirements and compliance needs.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sectors.map((sector, index) => (
              <div 
                key={index} 
                className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-white/50 dark:border-gray-700/50 hover:border-orange-200 dark:hover:border-orange-800"
              >
                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <sector.icon size={28} className="text-white" />
                  </div>
                  
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    {sector.name}
                  </h4>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {sector.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // ============== ABOUT SECTION COMPONENT ==============
  const About = () => (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-100/50 to-transparent dark:from-orange-900/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-gray-800 dark:to-gray-700 rounded-full text-orange-700 dark:text-orange-300 text-sm font-medium shadow-lg mb-8">
              <Shield size={16} className="mr-2" />
              Why Choose Us
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Excellence in
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Security Services
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              With years of experience in the security industry, we've built a reputation for reliability, 
              professionalism, and excellence. Our team is committed to providing the highest standard of 
              service across all sectors with innovative solutions and cutting-edge technology.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "500+", label: "Satisfied Clients", icon: UserCheck },
                { value: "24/7", label: "Support Available", icon: Shield },
                { value: "10+", label: "Years Experience", icon: Star },
                { value: "100%", label: "Licensed & Insured", icon: CheckCircle }
              ].map((stat, index) => (
                <div key={index} className="group bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-orange-100 dark:border-orange-900">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg group-hover:scale-110 transition-transform">
                      <stat.icon size={16} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                      {stat.value}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-8 shadow-2xl border border-orange-100 dark:border-orange-900">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Shield size={36} className="text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Commitment</h3>
                
                <blockquote className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed italic text-lg">
                  "We are dedicated to providing exceptional security and concierge services that exceed 
                  our clients' expectations. Your safety and satisfaction are our top priorities, backed by 
                  years of expertise and innovative solutions."
                </blockquote>
                
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="text-orange-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-sm text-orange-600 dark:text-orange-400 font-semibold">
                  5-Star Customer Satisfaction
                </p>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full animate-bounce opacity-20"></div>
            <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full animate-pulse opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );

  // ============== CONTACT SECTION COMPONENT ==============
  const Contact = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      setIsSubmitting(true);
      
      // Simulate form submission
      setTimeout(() => {
        alert('Thank you for your inquiry! We will contact you shortly!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: ''
        });
        setIsSubmitting(false);
      }, 1500);
    };

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    return (
      <section id="contact" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-orange-400/10 to-amber-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-orange-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-gray-800 dark:to-gray-700 rounded-full text-orange-700 dark:text-orange-300 text-sm font-medium shadow-lg mb-6">
              <Phone size={16} className="mr-2" />
              Get In Touch
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">
                Ready to Secure
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Your Business?
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Contact us today for a free consultation and custom quote. Our experts are ready to discuss your security needs and provide tailored solutions.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  {[
                    { icon: Phone, label: "Phone", value: "+44 (0) 79 8489 0730", href: "tel:+447984890730" },
                    { icon: Mail, label: "Email", value: "admin@jamessecurity.co.uk", href: "mailto:admin@jamessecurity.co.uk" },
                    { icon: MapPin, label: "Address", value: "James Security/Concierge Ltd Room 206, Jhamat House. Barking London IG11", href: null }
                  ].map((contact, index) => (
                    <div key={index} className="group flex items-start gap-4 p-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl border border-orange-200/50 dark:border-orange-800/50 hover:shadow-lg transition-all duration-300">
                      <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl group-hover:scale-110 transition-transform">
                        <contact.icon size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{contact.label}</h4>
                        {contact.href ? (
                          <a 
                            href={contact.href} 
                            className="text-gray-600 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <span className="text-gray-600 dark:text-gray-300">{contact.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Business Hours */}
              <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-6 border border-orange-200/50 dark:border-orange-800/50">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg">
                    <Shield size={16} className="text-white" />
                  </div>
                  Business Hours
                </h4>
                <div className="space-y-3 text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-medium">Emergency services only</span>
                  </div>
                  <div className="pt-3 border-t border-orange-200/50 dark:border-orange-800/50">
                    <p className="font-bold text-orange-600 dark:text-orange-400 flex items-center gap-2">
                      <Zap size={16} />
                      24/7 Emergency Response Available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-orange-200/50 dark:border-orange-800/50">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg">
                  <Mail size={16} className="text-white" />
                </div>
                Send us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-orange-200 dark:border-orange-800 rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-orange-200 dark:border-orange-800 rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-orange-200 dark:border-orange-800 rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      placeholder="+44 (0) xxx xxx xxxx"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-orange-200 dark:border-orange-800 rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      placeholder="Your company name"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Service Required
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-orange-200 dark:border-orange-800 rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                  >
                    <option value="">Select a service</option>
                    <option value="manned-guarding">Manned Guarding</option>
                    <option value="concierge">Concierge Services</option>
                    <option value="cctv">CCTV & Monitoring</option>
                    <option value="mobile-patrols">Mobile Patrols</option>
                    <option value="access-control">Access Control</option>
                    <option value="construction">Construction Security</option>
                    <option value="consultation">Consultation</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your security requirements in detail..."
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-orange-200 dark:border-orange-800 rounded-xl bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 backdrop-blur-sm resize-vertical"
                  />
                </div>
                
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  };

  // ============== FOOTER COMPONENT ==============
  const Footer = () => (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #f97316 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      <div className="relative z-10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl">
                  <Shield size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
                    James Security & Concierge
                  </h3>
                  <p className="text-gray-400 text-sm">Professional Security Solutions</p>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
                Professional security and concierge services you can trust. Protecting what matters most to you 
                with cutting-edge technology and expert personnel across all sectors.
              </p>
              
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-orange-400 fill-current" />
                ))}
                <span className="text-gray-400 text-sm ml-2">5-Star Service</span>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-orange-400">Services</h3>
              <ul className="space-y-3 text-gray-400">
                {[
                  "Manned Guarding",
                  "Concierge Services", 
                  "CCTV & Monitoring",
                  "Mobile Patrols",
                  "Access Control",
                  "Construction Security"
                ].map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#services" 
                      className="hover:text-orange-400 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact & Sectors */}
            <div>
              <h3 className="text-lg font-bold mb-6 text-orange-400">Quick Contact</h3>
              <div className="space-y-3 text-gray-400 mb-8">
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-orange-400" />
                  <span>+44 (0) 79 8489 0730</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-orange-400" />
                  <span>admin@jamessecurity.co.uk</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-orange-400" />
                  <span>London, United Kingdom</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 rounded-xl p-4 border border-orange-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={16} className="text-orange-400" />
                  <span className="text-orange-400 font-semibold">24/7 Emergency</span>
                </div>
                <p className="text-gray-400 text-sm">Always ready to respond</p>
              </div>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-center md:text-left">
                &copy; 2024 James Security & Concierge Services. All rights reserved.
              </p>
              
              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-orange-400 transition-colors">Licensing</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );

  // ============== MAIN APP RENDER ==============
  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
      
      <Header />
      <Hero />
      <Services />
      <Sectors />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;