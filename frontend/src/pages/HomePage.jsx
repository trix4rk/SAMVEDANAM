import React, { useState, useRef } from 'react';
import { 
  ArrowRight, 
  Search, 
  Layout, 
  Target, 
  GitMerge, 
  Award, 
  Settings, 
  TrendingUp, 
  Mail, 
  Phone, 
  Linkedin,
  ChevronDown,
  Star,
  CheckCircle2,
  Building2,
  Users,
  BarChart3,
  Menu,
  X,
  Play,
  Instagram,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const HomePage = () => {
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);
  const [showIBDropdown, setShowIBDropdown] = useState(false);
  const [showInsightsDropdown, setShowInsightsDropdown] = useState(false);
  
  const [contactForm, setContactForm] = useState({ 
    name: '', email: '', phone: '', company: '', city: '', lookingFor: '', message: '' 
  });
  const [newsletterForm, setNewsletterForm] = useState({ email: '', segment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const teamCarouselRef = useRef(null);
  const testimonialCarouselRef = useRef(null);

  // Form submission handlers with Formspree and EmailJS placeholders
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // [FORMSPREE ENDPOINT] Replace with: https://formspree.io/f/YOUR_FORM_ID
      // [EMAILJS CONFIG] Service ID: YOUR_SERVICE_ID, Template ID: YOUR_TEMPLATE_ID
      console.log('Contact form submitted:', contactForm);
      toast.success('Thank you! We\'ll be in touch within 24–48 working hours.');
      setContactForm({ name: '', email: '', phone: '', company: '', city: '', lookingFor: '', message: '' });
    } catch (error) {
      toast.error('Something went wrong. Please email us directly at reachus@samvedanam.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      // [FORMSPREE ENDPOINT] Replace with: https://formspree.io/f/YOUR_NEWSLETTER_FORM_ID
      console.log('Newsletter subscription:', newsletterForm);
      toast.success('You\'re subscribed! Expect curated insights from the Samvedanam team.');
      setNewsletterForm({ email: '', segment: '' });
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.');
    }
  };

  const scrollCarousel = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const servicesDropdownOptions = [
    {
      title: 'Fundraising',
      description: 'End-to-end capital raise support',
      href: '/investment-banking/fundraising'
    },
    {
      title: 'Mergers & Acquisitions',
      description: 'Strategic buy-side & sell-side advisory',
      href: '/investment-banking/mergers-acquisitions'
    }
  ];

  const services = [
    {
      id: 1,
      title: 'Fundraising',
      phases: ['From 0 to 1', 'From 1 to 10'],
      description: '[PLACEHOLDER — We support founders and businesses across every stage of their capital raise journey — from investment readiness to deal closure.]',
      segments: ['Startups', 'Corporates', 'MSMEs'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
      href: '/investment-banking/fundraising'
    },
    {
      id: 2,
      title: 'Mergers & Acquisitions',
      phases: ['Scale via Strategic M&A'],
      description: '[PLACEHOLDER — We advise on buy-side and sell-side transactions — from target identification and valuation to deal structuring and closure.]',
      segments: ['Startups', 'Corporates', 'MSMEs'],
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=500&fit=crop',
      href: '/investment-banking/mergers-acquisitions'
    },
    {
      id: 3,
      title: 'Business Advisory',
      phases: ['Strategy Elevate'],
      description: '[PLACEHOLDER — We help founders and CXOs design and execute sustainable growth strategies across business model, GTM, and operations.]',
      segments: ['Startups', 'Corporates', 'MSMEs'],
      image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=800&h=500&fit=crop',
      href: '/business-advisory'
    }
  ];

  const stats = [
    { number: '50+', label: 'Satisfied Clients' },
    { number: '20+', label: 'Transactions Completed' },
    { number: '$2Bn+', label: 'Deals Transacted' },
    { number: '20+', label: 'Years of Experience' }
  ];

  const frameworkSteps = [
    { number: '01', title: 'SPOT', description: 'Identify your specific advisory needs through detailed direct conversations — Define the problem!', icon: Search },
    { number: '02', title: 'STRUCTURE', description: 'Structure the engagement based on identified business needs, priorities and timelines', icon: Layout },
    { number: '03', title: 'SHOOT', description: 'Effective & engaging integrated delivery with your team, supported by expert inputs and research', icon: Target },
    { number: '04', title: 'SYNERGIZE', description: 'Continuous collaboration to ensure sustainable implementation and long-term value creation', icon: GitMerge }
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: 'Tier 1 Industry Experts',
      description: 'Each engagement is led by highly experienced industry experts with 15+ years across startups, large organizations, and consulting, bringing ground-level insights and Tier 1 education pedigree.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=500&fit=crop'
    },
    {
      icon: Settings,
      title: 'Customized Value Creation',
      description: 'We don\'t believe in transactional engagements. Every solution is customized based on your specific needs using our proprietary 4S framework.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
    },
    {
      icon: TrendingUp,
      title: 'Success-Based Engagement',
      description: 'We understand you need to prioritize every investment for growth. That\'s why we mostly charge you for the success of the engagement!',
      image: 'https://images.pexels.com/photos/6774947/pexels-photo-6774947.jpeg?w=800&h=500&fit=crop'
    }
  ];

  const teamFirstRow = [
    {
      name: 'Abhishek Chauhan',
      role: 'Founding Partner & CEO',
      bio: 'Strategy and Consulting professional with 20 years of experience. Led deals worth over $2 billion across ClimateTech, Fintech, EdTech, eHealth, Gaming, and more.',
      education: 'B.E. Gold Medalist, Punjab Engineering College | PGDBM, SPJIMR Mumbai | DBA, ESGCI Paris',
      email: 'abhishek.chauhan@samvedanam.com',
      linkedin: 'https://www.linkedin.com/in/abhishekchauhan82/',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop'
    },
    {
      name: 'Sunny Garg',
      role: 'Partner - Investment Banking',
      position: 'Head - PitchYourStory',
      bio: '20 years of experience in leading boutique investment banks and startups. Expert in financial modeling, fundraising, and valuations.',
      email: 'sunny.garg@samvedanam.com',
      linkedin: 'https://www.linkedin.com/in/sunnygarg/',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop'
    },
    {
      name: 'Rohit Singh',
      role: 'Partner - Investment Banking',
      position: 'Deal Origination',
      bio: '30+ years in banking and financial services. Former Head of Credit at Samba Financial Group UAE. Expertise in risk/reward evaluation and deal facilitation.',
      email: 'rohit@samvedanam.com',
      linkedin: 'https://www.linkedin.com/in/rohit-singh-samvedanam/',
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop'
    }
  ];

  const teamSecondRow = [
    {
      name: 'Ajay Krishnan',
      role: 'Advisor',
      position: 'Defense & Aerospace',
      bio: 'Former Navy fighter pilot with extensive experience in Aerospace and Defense. Strategic advisor for federal governments and military organizations.',
      linkedin: 'https://www.linkedin.com/in/ajay-k-a06396160',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop'
    },
    {
      name: 'Sulabh Varshney',
      role: 'Technology/AI Expert Partner',
      bio: 'IIT Delhi graduate with 15+ years helping founders tackle complex technology challenges. Expert in AI-driven automation and scalable architectures.',
      linkedin: 'https://www.linkedin.com/in/sulabhvarshney/',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    },
    {
      name: 'Nitin Garg',
      role: 'Expert Partner, Market Research',
      bio: '15+ years in marketing, consulting, and market research. Specialist in market sizing, entry strategies, and customer insights.',
      linkedin: 'https://www.linkedin.com/in/nitin-garg-5b4750170/',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
    }
  ];

  const textTestimonials = [
    {
      name: 'Lalit',
      company: 'TSUYO',
      role: 'Founder',
      content: 'Samvedanam\'s expertise in fundraising was instrumental in our seed round success. Their strategic approach and industry connections made all the difference.',
      rating: 5
    },
    {
      name: 'Nitin',
      company: 'Navadhan',
      role: 'Founder',
      content: 'The team\'s understanding of market dynamics and their customized advisory approach helped us navigate our growth phase effectively.',
      rating: 5
    },
    {
      name: 'Harminder',
      company: 'WAYA',
      role: 'Founder',
      content: 'Working with Samvedanam has been transformative. Their 4S framework brought clarity to our fundraising strategy and delivered results.',
      rating: 5
    }
  ];

  const videoTestimonials = [
    {
      name: '[PLACEHOLDER Client Name]',
      title: '[PLACEHOLDER — Fundraising Success Story]',
      thumbnail: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      // [PLACEHOLDER — REPLACE YOUTUBE VIDEO ID: XXXXXXXXXXX]
      youtubeId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID_1'
    },
    {
      name: '[PLACEHOLDER Client Name]',
      title: '[PLACEHOLDER — M&A Advisory Experience]',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      // [PLACEHOLDER — REPLACE YOUTUBE VIDEO ID: XXXXXXXXXXX]
      youtubeId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID_2'
    },
    {
      name: '[PLACEHOLDER Client Name]',
      title: '[PLACEHOLDER — Growth Strategy Impact]',
      thumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
      // [PLACEHOLDER — REPLACE YOUTUBE VIDEO ID: XXXXXXXXXXX]
      youtubeId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID_3'
    },
    {
      name: '[PLACEHOLDER Client Name]',
      title: '[PLACEHOLDER — Business Transformation]',
      thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop',
      // [PLACEHOLDER — REPLACE YOUTUBE VIDEO ID: XXXXXXXXXXX]
      youtubeId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID_4'
    }
  ];

  const faqData = [
    {
      question: 'What is the typical duration of an engagement?',
      answer: 'Engagement duration varies based on the scope and complexity of the project. Seed fundraising typically takes 3-6 months, while M&A transactions can take 6-12 months. Advisory engagements are customized based on your specific needs.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'We have extensive experience across ClimateTech, Fintech (Payments, Insurtech, Lending, Wealthtech), EdTech, eHealth, Gaming, Digital Advertising, eB2B retail, Agritech, EV/Automotive, D2C/Consumer, Defense, and Aerospace sectors.'
    },
    {
      question: 'How is your fee structure determined?',
      answer: 'We believe in flexible engagement models. For most engagements, we charge based on success - meaning our fees are aligned with the successful outcome of your transaction or advisory engagement. We can discuss specific fee structures during our initial consultation.'
    },
    {
      question: 'What makes Samvedanam different from other advisory firms?',
      answer: 'Our key differentiators include: (1) Tier 1 industry experts leading each engagement, (2) Customized solutions using our proprietary 4S framework, (3) Success-based fee structures, and (4) Deep industry insights supported by primary and secondary research.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header with New Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50">
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center">
              <img 
                src="https://samvedanam.com/wp-content/uploads/2025/09/SMVDM_Logo_V2.1-2048x297.png" 
                alt="Samvedanam Logo" 
                className="h-12 w-auto"
              />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6">
              {/* About Us Dropdown */}
              <div className="relative group">
                <button className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium flex items-center">
                  About Us <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <a href="/#our-approach" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Our Approach</a>
                  <a href="/#our-team" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Team</a>
                  <a href="/careers" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Careers</a>
                </div>
              </div>

              {/* Investment Banking Dropdown */}
              <div className="relative group">
                <button className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium flex items-center">
                  Investment Banking <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <a href="/investment-banking/fundraising" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Fundraising</a>
                  <a href="/investment-banking/mergers-acquisitions" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Mergers & Acquisitions</a>
                </div>
              </div>

              <a href="/business-advisory" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Business Advisory</a>
              <a href="/#client-speak" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Client Speak</a>
              <a href="/live-deals" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Live Deals</a>
              <a href="/academy" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Academy</a>

              {/* Insights Dropdown */}
              <div className="relative group">
                <button className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium flex items-center">
                  Insights <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <a href="/blog" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Blog</a>
                  <a href="/reports" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Our Reports</a>
                  <a href="/podcasts" className="block px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-amber-500 text-sm">Podcasts</a>
                </div>
              </div>

              <a href="/client-login">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                  Client Login
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-white"
              onClick={() => setShowMobileNav(!showMobileNav)}
            >
              {showMobileNav ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {showMobileNav && (
            <div className="lg:hidden mt-4 pb-4 space-y-2">
              <div>
                <button 
                  onClick={() => setShowAboutDropdown(!showAboutDropdown)}
                  className="w-full text-left px-4 py-2 text-slate-300 hover:text-amber-500 flex items-center justify-between"
                >
                  About Us <ChevronDown className={`h-4 w-4 transition-transform ${showAboutDropdown ? 'rotate-180' : ''}`} />
                </button>
                {showAboutDropdown && (
                  <div className="pl-8 space-y-2">
                    <a href="/#our-approach" className="block py-2 text-slate-400 hover:text-amber-500">Our Approach</a>
                    <a href="/#our-team" className="block py-2 text-slate-400 hover:text-amber-500">Team</a>
                    <a href="/careers" className="block py-2 text-slate-400 hover:text-amber-500">Careers</a>
                  </div>
                )}
              </div>

              <div>
                <button 
                  onClick={() => setShowIBDropdown(!showIBDropdown)}
                  className="w-full text-left px-4 py-2 text-slate-300 hover:text-amber-500 flex items-center justify-between"
                >
                  Investment Banking <ChevronDown className={`h-4 w-4 transition-transform ${showIBDropdown ? 'rotate-180' : ''}`} />
                </button>
                {showIBDropdown && (
                  <div className="pl-8 space-y-2">
                    <a href="/investment-banking/fundraising" className="block py-2 text-slate-400 hover:text-amber-500">Fundraising</a>
                    <a href="/investment-banking/mergers-acquisitions" className="block py-2 text-slate-400 hover:text-amber-500">Mergers & Acquisitions</a>
                  </div>
                )}
              </div>

              <a href="/business-advisory" className="block px-4 py-2 text-slate-300 hover:text-amber-500">Business Advisory</a>
              <a href="/#client-speak" className="block px-4 py-2 text-slate-300 hover:text-amber-500">Client Speak</a>
              <a href="/live-deals" className="block px-4 py-2 text-slate-300 hover:text-amber-500">Live Deals</a>
              <a href="/academy" className="block px-4 py-2 text-slate-300 hover:text-amber-500">Academy</a>

              <div>
                <button 
                  onClick={() => setShowInsightsDropdown(!showInsightsDropdown)}
                  className="w-full text-left px-4 py-2 text-slate-300 hover:text-amber-500 flex items-center justify-between"
                >
                  Insights <ChevronDown className={`h-4 w-4 transition-transform ${showInsightsDropdown ? 'rotate-180' : ''}`} />
                </button>
                {showInsightsDropdown && (
                  <div className="pl-8 space-y-2">
                    <a href="/blog" className="block py-2 text-slate-400 hover:text-amber-500">Blog</a>
                    <a href="/reports" className="block py-2 text-slate-400 hover:text-amber-500">Our Reports</a>
                    <a href="/podcasts" className="block py-2 text-slate-400 hover:text-amber-500">Podcasts</a>
                  </div>
                )}
              </div>

              <a href="/client-login" className="block px-4 py-2">
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                  Client Login
                </Button>
              </a>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95 z-10"></div>
          <img 
            src="https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        
        <div className="container mx-auto px-4 z-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20 px-4 py-2 text-sm">
              Investment Banking & Business Advisory
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Empowering Growth Through Strategic Capital
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
              Your trusted integrated growth advisory partner for sustainable business transformation and strategic capital solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="/#get-in-touch">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg group">
                  Schedule a Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>

              {/* Our Services Dropdown Button */}
              <div className="relative">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg"
                  onClick={() => setShowServicesDropdown(!showServicesDropdown)}
                >
                  Our Services
                  <ChevronDown className="ml-2 h-5 w-5" />
                </Button>

                {/* Services Dropdown */}
                {showServicesDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl p-2 min-w-[320px] z-50">
                    {servicesDropdownOptions.map((option, index) => (
                      <a
                        key={index}
                        href={option.href}
                        className="block p-4 hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <div className="text-white font-semibold mb-1">{option.title}</div>
                        <div className="text-slate-400 text-sm">{option.description}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 hover:bg-slate-800/50 transition-all">
                <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                <div className="text-slate-400 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capital Solutions for Every Growth Stage */}
      <section id="services" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Our Services</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Capital Solutions for Every Growth Stage
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Comprehensive financial advisory services tailored to your growth stage
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group">
                <CardHeader>
                  <div className="h-48 rounded-lg overflow-hidden mb-4">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {service.phases.map((phase, idx) => (
                      <Badge key={idx} className="bg-slate-700 text-slate-300">{phase}</Badge>
                    ))}
                  </div>
                  <CardTitle className="text-2xl text-white mb-3">{service.title}</CardTitle>
                  <CardDescription className="text-slate-300 leading-relaxed mb-4">
                    {service.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.segments.map((segment, idx) => (
                      <Badge key={idx} variant="outline" className="border-amber-500/30 text-amber-500 text-xs">
                        {segment}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <a href={service.href}>
                    <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section id="our-approach" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Our Methodology</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Approach
            </h2>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <div className="prose prose-lg prose-invert mx-auto">
              <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                [PLACEHOLDER — At Samvedanam, we believe in a diagnostic and partnership-driven approach to advisory. 
                We don't offer cookie-cutter solutions. Instead, we take the time to understand your unique business 
                context, challenges, and aspirations before crafting a tailored engagement.]
              </p>
              <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                [PLACEHOLDER — Our engagements are built on deep collaboration with founders and leadership teams. 
                We work alongside you — bringing strategic frameworks, industry insights, and execution support 
                to help you navigate growth challenges and capital decisions with confidence.]
              </p>
              <p className="text-slate-300 leading-relaxed text-lg">
                [PLACEHOLDER — Whether it's fundraising, M&A, or strategic advisory, we focus on sustainable 
                outcomes that create long-term value for your business, your team, and your stakeholders.]
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {frameworkSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="h-8 w-8 text-amber-500" />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-slate-600">{step.number}</span>
                      <CardTitle className="text-2xl text-white">{step.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Why Samvedanam</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              What sets us apart in the investment banking landscape
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group overflow-hidden">
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-6 w-6 text-amber-500" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-white mb-3">{item.title}</CardTitle>
                        <CardDescription className="text-slate-400 text-base leading-relaxed">
                          {item.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="our-team" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Our Team</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Meet Our Experts
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Tier 1 industry professionals with decades of combined experience
            </p>
          </div>

          {/* First Row - Keep as is */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {teamFirstRow.map((member, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group">
                <CardHeader>
                  <div className="relative mb-4">
                    <div className="w-full h-64 rounded-lg overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center transition-colors"
                    >
                      <Linkedin className="h-5 w-5 text-white" />
                    </a>
                  </div>
                  <CardTitle className="text-xl text-white mb-1">{member.name}</CardTitle>
                  <CardDescription className="text-amber-500 font-medium mb-1">{member.role}</CardDescription>
                  {member.position && (
                    <CardDescription className="text-slate-400 text-sm">{member.position}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 text-sm leading-relaxed mb-3">{member.bio}</p>
                  {member.education && (
                    <p className="text-slate-500 text-xs leading-relaxed">{member.education}</p>
                  )}
                  {member.email && (
                    <div className="mt-4 flex items-center text-amber-500 text-sm">
                      <Mail className="h-4 w-4 mr-2" />
                      {member.email}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Second Row - Carousel */}
          <div className="relative">
            <button 
              onClick={() => scrollCarousel(teamCarouselRef, 'left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center shadow-xl"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>
            
            <div 
              ref={teamCarouselRef}
              className="flex gap-8 overflow-x-auto scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {teamSecondRow.map((member, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group flex-shrink-0 w-full md:w-[calc(33.333%-1.5rem)]">
                  <CardHeader>
                    <div className="relative mb-4">
                      <div className="w-full h-64 rounded-lg overflow-hidden">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center transition-colors"
                      >
                        <Linkedin className="h-5 w-5 text-white" />
                      </a>
                    </div>
                    <CardTitle className="text-xl text-white mb-1">{member.name}</CardTitle>
                    <CardDescription className="text-amber-500 font-medium mb-1">{member.role}</CardDescription>
                    {member.position && (
                      <CardDescription className="text-slate-400 text-sm">{member.position}</CardDescription>
                    )}
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <button 
              onClick={() => scrollCarousel(teamCarouselRef, 'right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center shadow-xl"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        </div>
      </section>

      {/* Client Speak - Testimonials */}
      <section id="client-speak" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Client Success</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Trusted by founders and business leaders across industries
            </p>
          </div>

          {/* Row 1: Text Testimonials Carousel */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Client Testimonials</h3>
            <div className="relative max-w-6xl mx-auto">
              <button 
                onClick={() => scrollCarousel(testimonialCarouselRef, 'left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center shadow-xl"
              >
                <ChevronLeft className="h-5 w-5 text-white" />
              </button>
              
              <div 
                ref={testimonialCarouselRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {textTestimonials.map((testimonial, index) => (
                  <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all flex-shrink-0 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                    <CardHeader>
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                      <CardDescription className="text-slate-300 text-base leading-relaxed">
                        "{testimonial.content}"
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                          <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-white font-medium">{testimonial.name}</p>
                          <p className="text-slate-400 text-sm">{testimonial.role}, {testimonial.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <button 
                onClick={() => scrollCarousel(testimonialCarouselRef, 'right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center shadow-xl"
              >
                <ChevronRight className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>

          {/* Row 2: Video Testimonials */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Video Testimonials</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {videoTestimonials.map((video, index) => (
                <Card 
                  key={index} 
                  className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all cursor-pointer group"
                  onClick={() => window.open(`https://www.youtube.com/watch?v=${video.youtubeId}`, '_blank')}
                >
                  <CardContent className="p-0">
                    <div className="relative h-48 overflow-hidden rounded-t-lg">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/60 transition-colors">
                        <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center">
                          <Play className="h-8 w-8 text-white ml-1" fill="white" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-white font-semibold mb-1">{video.name}</p>
                      <p className="text-slate-400 text-sm">{video.title}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">FAQ</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Everything you need to know about working with us
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-slate-800/50 border-slate-700 rounded-lg px-6 backdrop-blur-sm"
                >
                  <AccordionTrigger className="text-white hover:text-amber-500 text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-400 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section id="get-in-touch" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Get In Touch</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Let's Start a Conversation
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Ready to take your business to the next level? Reach out to us today.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Part A: Contact Form */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Send Us a Message</CardTitle>
                <CardDescription className="text-slate-400">
                  Fill out the form and we'll get back to you within 24–48 working hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <Input
                    placeholder="Full Name *"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    required
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                  <Input
                    type="email"
                    placeholder="Email *"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    required
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                  <Input
                    type="tel"
                    placeholder="Phone"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                  <Input
                    placeholder="Company / Startup Name"
                    value={contactForm.company}
                    onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                  <Input
                    placeholder="City"
                    value={contactForm.city}
                    onChange={(e) => setContactForm({...contactForm, city: e.target.value})}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                  <select
                    value={contactForm.lookingFor}
                    onChange={(e) => setContactForm({...contactForm, lookingFor: e.target.value})}
                    required
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-md text-white"
                  >
                    <option value="">What are you looking for? *</option>
                    <option value="fundraising">Fundraising</option>
                    <option value="ma">Mergers & Acquisitions</option>
                    <option value="advisory">Business Advisory</option>
                    <option value="academy">Academy & Workshops</option>
                    <option value="other">Other</option>
                  </select>
                  <Textarea
                    placeholder="Briefly describe your requirement"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    rows={4}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {/* Part B: Contact Information */}
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <a href="mailto:reachus@samvedanam.com" className="flex items-start gap-4 hover:bg-slate-700/50 p-3 rounded-lg transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Email</p>
                      <p className="text-white">reachus@samvedanam.com</p>
                    </div>
                  </a>
                  <a href="tel:+919741306897" className="flex items-start gap-4 hover:bg-slate-700/50 p-3 rounded-lg transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Phone</p>
                      <p className="text-white">+91 97413 06897</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 p-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Locations</p>
                      <p className="text-white">Chandigarh · Delhi · Bangalore</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Part C: Newsletter Signup */}
              <Card className="bg-gradient-to-br from-amber-600 to-orange-600 border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Subscribe to Our Newsletter</CardTitle>
                  <CardDescription className="text-amber-50">
                    Get the latest insights on investment banking and market trends
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={newsletterForm.email}
                      onChange={(e) => setNewsletterForm({...newsletterForm, email: e.target.value})}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                    />
                    <select
                      value={newsletterForm.segment}
                      onChange={(e) => setNewsletterForm({...newsletterForm, segment: e.target.value})}
                      className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-md text-white"
                    >
                      <option value="">I am a...</option>
                      <option value="founder">Founder</option>
                      <option value="cxo">CXO</option>
                      <option value="investor">Investor</option>
                      <option value="other">Other</option>
                    </select>
                    <Button type="submit" className="w-full bg-white text-amber-600 hover:bg-amber-50">
                      Subscribe
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Column 1 - Brand */}
            <div>
              <img 
                src="https://samvedanam.com/wp-content/uploads/2025/09/SMVDM_Logo_V2.1-2048x297.png" 
                alt="Samvedanam Logo" 
                className="h-10 w-auto mb-4"
              />
              <p className="text-slate-400 text-sm leading-relaxed">
                [PLACEHOLDER — Your trusted integrated growth advisory partner for sustainable business transformation and strategic capital solutions across India.]
              </p>
            </div>
            
            {/* Column 2 - Company */}
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="/" className="hover:text-amber-500 transition-colors">About Us</a></li>
                <li><a href="/#our-approach" className="hover:text-amber-500 transition-colors">Our Approach</a></li>
                <li><a href="/#our-team" className="hover:text-amber-500 transition-colors">Team</a></li>
                <li><a href="/careers" className="hover:text-amber-500 transition-colors">Careers</a></li>
              </ul>
            </div>
            
            {/* Column 3 - Services */}
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="/investment-banking/fundraising" className="hover:text-amber-500 transition-colors">Fundraising</a></li>
                <li><a href="/investment-banking/mergers-acquisitions" className="hover:text-amber-500 transition-colors">Mergers & Acquisitions</a></li>
                <li><a href="/business-advisory" className="hover:text-amber-500 transition-colors">Business Advisory</a></li>
                <li><a href="/academy" className="hover:text-amber-500 transition-colors">Academy</a></li>
              </ul>
            </div>
            
            {/* Column 4 - Insights & Connect */}
            <div>
              <h4 className="text-white font-semibold mb-4">Insights & Connect</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="/blog" className="hover:text-amber-500 transition-colors">Blog</a></li>
                <li><a href="/reports" className="hover:text-amber-500 transition-colors">Our Reports</a></li>
                <li><a href="/podcasts" className="hover:text-amber-500 transition-colors">Podcasts</a></li>
                <li><a href="/#get-in-touch" className="hover:text-amber-500 transition-colors">Get in Touch</a></li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © 2025 Samvedanam Consulting & Learning Solutions Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex gap-3">
              {/* [REPLACE WITH REAL URL] */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Linkedin className="h-5 w-5 text-white" />
              </a>
              {/* [REPLACE WITH REAL URL] */}
              <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Instagram className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
