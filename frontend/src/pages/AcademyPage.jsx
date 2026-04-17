import React, { useState } from 'react';
import { ArrowRight, BookOpen, Users, GraduationCap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AcademyPage = () => {
  const [interestForm, setInterestForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    interests: [],
    participants: '',
    notes: ''
  });

  const programs = [
    {
      icon: GraduationCap,
      title: '[PLACEHOLDER — Fundraising Readiness]',
      description: '[PLACEHOLDER — Comprehensive workshop on preparing your business for fundraising, from pitch narrative to investor engagement]',
      duration: '2-day workshop',
      audience: 'Founders, CXOs'
    },
    {
      icon: BookOpen,
      title: '[PLACEHOLDER — Financial Modelling for Founders]',
      description: '[PLACEHOLDER — Hands-on training on building robust financial models, projections, and understanding unit economics]',
      duration: '1-day intensive',
      audience: 'Founders, Finance Teams'
    },
    {
      icon: Users,
      title: '[PLACEHOLDER — Investor Storytelling & Pitch]',
      description: '[PLACEHOLDER — Master the art of crafting compelling narratives and delivering impactful investor pitches]',
      duration: 'Half-day masterclass',
      audience: 'Founders, Leadership'
    },
    {
      icon: GraduationCap,
      title: '[PLACEHOLDER — Strategy & Execution Bootcamps]',
      description: '[PLACEHOLDER — Intensive sessions on strategic thinking, prioritization, and execution frameworks for growth]',
      duration: '3-day bootcamp',
      audience: 'Leadership Teams'
    }
  ];

  const programTopics = [
    'Fundraising Readiness',
    'Financial Modelling',
    'Investor Storytelling',
    'Strategy Bootcamp'
  ];

  const handleCheckboxChange = (topic) => {
    setInterestForm(prev => ({
      ...prev,
      interests: prev.interests.includes(topic)
        ? prev.interests.filter(t => t !== topic)
        : [...prev.interests, topic]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // [PLACEHOLDER — REPLACE WITH GOOGLE SHEETS API]
    // Google Sheet URL: https://docs.google.com/spreadsheets/d/REPLACE_WITH_SHEET_ID
    console.log('Academy interest submitted:', interestForm);
    toast.success('Thank you! We\'ll reach out with program details soon.');
    setInterestForm({
      name: '',
      email: '',
      organization: '',
      role: '',
      interests: [],
      participants: '',
      notes: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">Learning & Development</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Samvedanam Academy
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              [PLACEHOLDER — Capacity building programs in fundraising, financial modelling, and strategic 
              thinking for founders and their teams. Learn from experienced practitioners through 
              structured workshops and bootcamps.]
            </p>
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white"
              onClick={() => document.getElementById('interest-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Register Your Interest
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Programs</h2>
            <p className="text-xl text-slate-400">Structured learning experiences for founders and teams</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {programs.map((program, index) => {
              const IconComponent = program.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-amber-500" />
                    </div>
                    <CardTitle className="text-xl text-white mb-2">{program.title}</CardTitle>
                    <div className="flex gap-2 text-sm text-slate-400">
                      <Badge variant="outline" className="border-slate-600 text-slate-400">{program.duration}</Badge>
                      <Badge variant="outline" className="border-slate-600 text-slate-400">{program.audience}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 text-sm leading-relaxed">{program.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Format & Audience */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Format & Audience</h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-slate-300 leading-relaxed mb-4">
                    [PLACEHOLDER — Our programs are delivered through live workshops, cohort-based learning, 
                    and customized sessions for organizations. We combine theoretical frameworks with practical 
                    exercises and real-world case studies.]
                  </p>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    [PLACEHOLDER — Programs are designed for founders, CXOs, and leadership teams looking to 
                    strengthen their capabilities in fundraising, strategy, and execution. We also offer 
                    tailored in-house programs for organizations.]
                  </p>
                  <p className="text-slate-300 leading-relaxed">
                    [PLACEHOLDER — Sessions are led by experienced practitioners from the Samvedanam team, 
                    bringing real-world insights from hundreds of transactions and advisory engagements.]
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interest Form */}
      <section id="interest-form" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-3xl text-white text-center">Register Your Interest</CardTitle>
                <p className="text-slate-400 text-center">
                  Let us know what you're interested in and we'll share program details
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Name *"
                      value={interestForm.name}
                      onChange={(e) => setInterestForm({...interestForm, name: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                    <Input
                      type="email"
                      placeholder="Email *"
                      value={interestForm.email}
                      onChange={(e) => setInterestForm({...interestForm, email: e.target.value})}
                      required
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Organization"
                      value={interestForm.organization}
                      onChange={(e) => setInterestForm({...interestForm, organization: e.target.value})}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                    <Input
                      placeholder="Your Role"
                      value={interestForm.role}
                      onChange={(e) => setInterestForm({...interestForm, role: e.target.value})}
                      className="bg-slate-700/50 border-slate-600 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm mb-3 block">What are you interested in? *</label>
                    <div className="space-y-2">
                      {programTopics.map(topic => (
                        <label key={topic} className="flex items-center text-slate-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={interestForm.interests.includes(topic)}
                            onChange={() => handleCheckboxChange(topic)}
                            className="mr-2 h-4 w-4 rounded border-slate-600 bg-slate-700"
                          />
                          {topic}
                        </label>
                      ))}
                    </div>
                  </div>
                  <Input
                    placeholder="Number of Participants (if organization-wide)"
                    value={interestForm.participants}
                    onChange={(e) => setInterestForm({...interestForm, participants: e.target.value})}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                  <Textarea
                    placeholder="Additional Notes"
                    value={interestForm.notes}
                    onChange={(e) => setInterestForm({...interestForm, notes: e.target.value})}
                    rows={3}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                  <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                    Submit Interest
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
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

export default AcademyPage;
