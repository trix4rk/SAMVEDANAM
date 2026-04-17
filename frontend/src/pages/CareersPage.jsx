import React, { useState } from 'react';
import { ArrowRight, Users, TrendingUp, Award, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CareersPage = () => {
  const [applicationForm, setApplicationForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    linkedinUrl: '',
    experience: '',
    cvLink: '',
    whyJoin: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // [PLACEHOLDER — REPLACE WITH GOOGLE SHEETS API OR FORMSPREE]
    // Using Formspree as fallback: https://formspree.io/f/YOUR_FORM_ID
    console.log('Application submitted:', applicationForm);
    toast.success('Application submitted! We\'ll review and get back to you soon.');
    setApplicationForm({
      name: '',
      email: '',
      phone: '',
      role: '',
      linkedinUrl: '',
      experience: '',
      cvLink: '',
      whyJoin: ''
    });
  };

  const benefits = [
    {
      icon: TrendingUp,
      title: 'High-Impact Mandates',
      description: '[PLACEHOLDER] Work on meaningful deals and advisory mandates that shape businesses and create lasting value'
    },
    {
      icon: Users,
      title: 'Mentorship from Practitioners',
      description: '[PLACEHOLDER] Learn directly from experienced advisors with decades of consulting and investment banking experience'
    },
    {
      icon: Briefcase,
      title: 'Direct CXO Exposure',
      description: '[PLACEHOLDER] Collaborate directly with founders, CXOs, and business leaders on strategic initiatives'
    },
    {
      icon: Award,
      title: 'Learning-First Culture',
      description: '[PLACEHOLDER] Flexible, outcome-oriented environment that prioritizes continuous learning and professional growth'
    }
  ];

  const openRoles = [
    {
      title: '[PLACEHOLDER — Investment Banking Analyst]',
      location: '[PLACEHOLDER — Chandigarh / Delhi / Bangalore]',
      type: 'Full-time',
      responsibilities: [
        '[PLACEHOLDER — Support fundraising and M&A transactions]',
        '[PLACEHOLDER — Conduct financial modeling and valuation analysis]',
        '[PLACEHOLDER — Prepare pitch decks and information memorandums]',
        '[PLACEHOLDER — Coordinate with clients and investors]'
      ],
      requirements: [
        '[PLACEHOLDER — 1-3 years experience in investment banking or consulting]',
        '[PLACEHOLDER — Strong financial modeling and Excel skills]',
        '[PLACEHOLDER — Excellent communication and presentation abilities]',
        '[PLACEHOLDER — MBA or CA preferred]'
      ]
    },
    {
      title: '[PLACEHOLDER — Business Advisory Consultant]',
      location: '[PLACEHOLDER — Remote / Hybrid]',
      type: 'Full-time',
      responsibilities: [
        '[PLACEHOLDER — Lead strategy and growth advisory engagements]',
        '[PLACEHOLDER — Conduct market research and competitive analysis]',
        '[PLACEHOLDER — Design business models and GTM strategies]',
        '[PLACEHOLDER — Present insights to client leadership teams]'
      ],
      requirements: [
        '[PLACEHOLDER — 3-5 years in management consulting or strategy roles]',
        '[PLACEHOLDER — Strong analytical and problem-solving skills]',
        '[PLACEHOLDER — Experience with startups or MSMEs preferred]',
        '[PLACEHOLDER — MBA from top-tier institution]'
      ]
    },
    {
      title: '[PLACEHOLDER — Investment Banking Intern]',
      location: '[PLACEHOLDER — Chandigarh / Delhi]',
      type: 'Internship',
      responsibilities: [
        '[PLACEHOLDER — Support deal execution and research activities]',
        '[PLACEHOLDER — Assist in financial analysis and due diligence]',
        '[PLACEHOLDER — Prepare presentation materials and reports]',
        '[PLACEHOLDER — Coordinate meetings and follow-ups]'
      ],
      requirements: [
        '[PLACEHOLDER — Currently pursuing MBA, CA, or related degree]',
        '[PLACEHOLDER — Strong interest in investment banking]',
        '[PLACEHOLDER — Proficiency in MS Excel and PowerPoint]',
        '[PLACEHOLDER — Available for 3-6 months internship]'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">Careers at Samvedanam</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              [PLACEHOLDER — Grow with Samvedanam]
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              [PLACEHOLDER — Join a team of experienced advisors working with founders and CXOs on 
              high-impact mandates. We offer a learning-first culture where you grow alongside 
              meaningful work that shapes businesses.]
            </p>
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white"
              onClick={() => document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Open Roles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Join Samvedanam</h2>
            <p className="text-xl text-slate-400">What makes working with us different</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-amber-500" />
                    </div>
                    <CardTitle className="text-xl text-white">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Open Roles</h2>
            <p className="text-xl text-slate-400">Join our growing team</p>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            {openRoles.map((role, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl text-white mb-2">{role.title}</CardTitle>
                      <CardDescription className="text-slate-400">
                        {role.location} • {role.type}
                      </CardDescription>
                    </div>
                    <Button 
                      className="bg-amber-600 hover:bg-amber-700"
                      onClick={() => document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Apply Now
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-white font-semibold mb-3">Responsibilities:</h4>
                      <ul className="space-y-2">
                        {role.responsibilities.map((item, idx) => (
                          <li key={idx} className="text-slate-400 text-sm flex items-start">
                            <span className="text-amber-500 mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-3">Requirements:</h4>
                      <ul className="space-y-2">
                        {role.requirements.map((item, idx) => (
                          <li key={idx} className="text-slate-400 text-sm flex items-start">
                            <span className="text-amber-500 mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-3xl text-white">Apply Now</CardTitle>
                <CardDescription className="text-slate-400">
                  Fill out the form below and we'll review your application
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Full Name *"
                      value={applicationForm.name}
                      onChange={(e) => setApplicationForm({...applicationForm, name: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                    <Input
                      type="email"
                      placeholder="Email *"
                      value={applicationForm.email}
                      onChange={(e) => setApplicationForm({...applicationForm, email: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      type="tel"
                      placeholder="Phone"
                      value={applicationForm.phone}
                      onChange={(e) => setApplicationForm({...applicationForm, phone: e.target.value})}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                    <Input
                      placeholder="Role Applying For *"
                      value={applicationForm.role}
                      onChange={(e) => setApplicationForm({...applicationForm, role: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="LinkedIn URL"
                      value={applicationForm.linkedinUrl}
                      onChange={(e) => setApplicationForm({...applicationForm, linkedinUrl: e.target.value})}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                    <Input
                      placeholder="Years of Experience"
                      value={applicationForm.experience}
                      onChange={(e) => setApplicationForm({...applicationForm, experience: e.target.value})}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <Input
                    placeholder="Link to CV / Resume *"
                    value={applicationForm.cvLink}
                    onChange={(e) => setApplicationForm({...applicationForm, cvLink: e.target.value})}
                    required
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                  <Textarea
                    placeholder="Why do you want to work with Samvedanam? *"
                    value={applicationForm.whyJoin}
                    onChange={(e) => setApplicationForm({...applicationForm, whyJoin: e.target.value})}
                    required
                    rows={4}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                  <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                    Submit Application
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="text-xs text-slate-500 text-center">
                    By submitting, you agree to our processing of your application data
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default CareersPage;
