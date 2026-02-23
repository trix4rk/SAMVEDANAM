import React, { useState } from 'react';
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
  BarChart3
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import {
  heroData,
  statsData,
  servicesData,
  frameworkData,
  whyChooseUsData,
  teamData,
  testimonialsData,
  blogData,
  faqData,
  contactInfo,
  submitContactForm,
  submitNewsletterForm
} from '../utils/mockData';

const iconMap = {
  Search: Search,
  Layout: Layout,
  Target: Target,
  GitMerge: GitMerge,
  Award: Award,
  Settings: Settings,
  TrendingUp: TrendingUp
};

const HomePage = () => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '', service: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const result = await submitContactForm(contactForm);
      toast.success(result.message);
      setContactForm({ name: '', email: '', phone: '', message: '', service: '' });
    } catch (error) {
      toast.error('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    try {
      const result = await submitNewsletterForm(newsletterEmail);
      toast.success(result.message);
      setNewsletterEmail('');
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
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
            <div className="hidden lg:flex items-center space-x-6">
              <a href="/" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Home</a>
              <a href="#investment-banking" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Investment Banking</a>
              <a href="#business-advisory" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Business Advisory</a>
              <a href="#approach" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Our Approach</a>
              <a href="#team" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Team</a>
              <a href="#testimonials" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Client Speak</a>
              <a href="#blog" className="text-slate-300 hover:text-amber-500 transition-colors text-sm font-medium">Blog</a>
              <a href="#contact">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-950/95 z-10"></div>
          <img 
            src={heroData.image} 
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
              {heroData.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
              {heroData.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#contact">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg group">
                  {heroData.ctaText}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#services">
                <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg">
                  {heroData.secondaryCtaText}
                  <ChevronDown className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 hover:bg-slate-800/50 transition-all">
                <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                <div className="text-slate-400 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="investment-banking" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Investment Banking</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Capital Solutions for Every Growth Stage
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              From seed funding to strategic M&A, we guide your capital journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            {servicesData.slice(0, 2).map((service, index) => (
              <Card key={service.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group">
                <CardHeader>
                  <div className="h-48 rounded-lg overflow-hidden mb-4">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <Badge className="mb-3 bg-slate-700 text-slate-300 w-fit">{service.phase}</Badge>
                  <CardTitle className="text-2xl text-white mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-amber-500 font-medium">{service.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {service.types.map((type, idx) => (
                        <Badge key={idx} variant="outline" className="border-amber-500/30 text-amber-500">
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-slate-300 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-amber-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white group">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Business Advisory Section */}
          <div id="business-advisory" className="mt-16">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Business Advisory</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Strategy Elevate - Integrated Advisory Services
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                Comprehensive advisory covering deal advisory, growth strategy, and market research
              </p>
            </div>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group max-w-4xl mx-auto">
              <CardHeader>
                <div className="h-64 rounded-lg overflow-hidden mb-4">
                  <img 
                    src={servicesData[2].image} 
                    alt={servicesData[2].title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <Badge className="mb-3 bg-slate-700 text-slate-300 w-fit">{servicesData[2].phase}</Badge>
                <CardTitle className="text-2xl text-white mb-2">{servicesData[2].title}</CardTitle>
                <CardDescription className="text-amber-500 font-medium">{servicesData[2].subtitle}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 mb-6">{servicesData[2].description}</p>
                
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {servicesData[2].types.map((type, idx) => (
                      <Badge key={idx} variant="outline" className="border-amber-500/30 text-amber-500">
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-3 mb-6">
                  {servicesData[2].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-slate-300 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-amber-500 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white group">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4S Framework */}
      <section id="approach" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Our Methodology</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {frameworkData.title}
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              {frameworkData.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {frameworkData.steps.map((step, index) => {
              const IconComponent = iconMap[step.icon];
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl font-bold text-slate-600">0{index + 1}</span>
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
            {whyChooseUsData.map((item, index) => {
              const IconComponent = iconMap[item.icon];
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
      <section id="team" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamData.map((member) => (
              <Card key={member.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group">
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
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-900/50">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.map((testimonial) => (
              <Card key={testimonial.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all">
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
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-amber-500/10 text-amber-500 border-amber-500/20">Insights</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Latest From Our Blog
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Industry insights and thought leadership
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {blogData.map((post) => (
              <Card key={post.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all group overflow-hidden">
                <div className="h-56 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3 text-sm text-slate-400">
                    <Badge variant="outline" className="border-amber-500/30 text-amber-500">{post.category}</Badge>
                    <span>{post.date}</span>
                  </div>
                  <CardTitle className="text-xl text-white mb-3 group-hover:text-amber-500 transition-colors">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-slate-400 leading-relaxed">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-slate-400 text-sm">By {post.author}</p>
                    <Button variant="ghost" className="text-amber-500 hover:text-amber-400 hover:bg-slate-700">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-900/50">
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

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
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
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Send Us a Message</CardTitle>
                <CardDescription className="text-slate-400">
                  Fill out the form and we'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <Input
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <select
                      value={contactForm.service}
                      onChange={(e) => setContactForm({...contactForm, service: e.target.value})}
                      className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-md text-white"
                      required
                    >
                      <option value="">Select a Service</option>
                      <option value="seed-funding">Seed Funding (&lt;$2Mn)</option>
                      <option value="fundraising-ma">Fundraising & M&A (&gt;$2Mn)</option>
                      <option value="business-advisory">Business Advisory</option>
                      <option value="deal-advisory">Deal Advisory</option>
                      <option value="market-research">Market Research</option>
                    </select>
                  </div>
                  <div>
                    <Textarea
                      placeholder="Your Message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      required
                      rows={4}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </div>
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
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Email</p>
                      <p className="text-white">{contactInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Phone</p>
                      <p className="text-white">{contactInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                      <Building2 className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Location</p>
                      <p className="text-white">{contactInfo.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-600 to-orange-600 border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Subscribe to Our Newsletter</CardTitle>
                  <CardDescription className="text-amber-50">
                    Get the latest insights on investment banking and market trends
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                    />
                    <Button type="submit" className="bg-white text-amber-600 hover:bg-amber-50">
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
            <div>
              <img 
                src="https://samvedanam.com/wp-content/uploads/2025/09/SMVDM_Logo_V2.1-2048x297.png" 
                alt="Samvedanam Logo" 
                className="h-10 w-auto mb-4"
              />
              <p className="text-slate-400 text-sm leading-relaxed">
                Your trusted partner for investment banking and business advisory services.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Investment Banking</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#investment-banking" className="hover:text-amber-500 transition-colors">Seed Funding (0 to 1)</a></li>
                <li><a href="#investment-banking" className="hover:text-amber-500 transition-colors">M&A Advisory (1 to 10)</a></li>
                <li><a href="#business-advisory" className="hover:text-amber-500 transition-colors">Business Advisory</a></li>
                <li><a href="#business-advisory" className="hover:text-amber-500 transition-colors">Market Research</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#team" className="hover:text-amber-500 transition-colors">Our Team</a></li>
                <li><a href="#approach" className="hover:text-amber-500 transition-colors">Our Approach</a></li>
                <li><a href="#testimonials" className="hover:text-amber-500 transition-colors">Client Speak</a></li>
                <li><a href="#blog" className="hover:text-amber-500 transition-colors">Blog</a></li>
                <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex gap-3">
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                  <Linkedin className="h-5 w-5 text-white" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2025 Samvedanam Consulting & Learning Solutions Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
