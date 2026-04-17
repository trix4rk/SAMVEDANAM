import React from 'react';
import { ArrowRight, Compass, BarChart3, Users, Lightbulb, TrendingUp, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BusinessAdvisoryPage = () => {
  const problemStatements = [
    {
      icon: Compass,
      title: 'Growth Strategy & Prioritisation',
      description: '[PLACEHOLDER] Define clear growth priorities, market positioning, and strategic roadmap for sustainable expansion'
    },
    {
      icon: Target,
      title: 'GTM & Sales Engine Design',
      description: '[PLACEHOLDER] Design go-to-market strategies, sales processes, and customer acquisition frameworks'
    },
    {
      icon: BarChart3,
      title: 'Business Model & Unit Economics',
      description: '[PLACEHOLDER] Optimize business models, pricing strategies, and unit economics for profitability'
    },
    {
      icon: Users,
      title: 'Organisation & Operating Model',
      description: '[PLACEHOLDER] Design organizational structures, processes, and operating models for scale'
    },
    {
      icon: TrendingUp,
      title: 'Investor Readiness & Board Communication',
      description: '[PLACEHOLDER] Prepare for fundraising, improve investor reporting, and strengthen board engagement'
    },
    {
      icon: Lightbulb,
      title: 'Market Entry & Expansion Strategy',
      description: '[PLACEHOLDER] Evaluate new markets, assess entry strategies, and plan geographic or product expansion'
    }
  ];

  const servicePillars = [
    {
      title: '[PLACEHOLDER — Strategy & Growth Advisory]',
      description: '[PLACEHOLDER — Help define vision, strategy, and growth priorities. Support strategic planning, market analysis, and business model design.]',
      deliverables: [
        '[PLACEHOLDER — Strategic roadmap and priorities]',
        '[PLACEHOLDER — Market sizing and opportunity assessment]',
        '[PLACEHOLDER — Business model canvas and validation]'
      ]
    },
    {
      title: '[PLACEHOLDER — Execution & Operations]',
      description: '[PLACEHOLDER — Design and implement operating models, processes, and organizational structures to support growth and scale.]',
      deliverables: [
        '[PLACEHOLDER — Operating model design]',
        '[PLACEHOLDER — Process documentation and SOPs]',
        '[PLACEHOLDER — Performance management frameworks]'
      ]
    },
    {
      title: '[PLACEHOLDER — Deal & Investor Advisory]',
      description: '[PLACEHOLDER — Support fundraising preparation, investor communication, and strategic M&A evaluation for growth.]',
      deliverables: [
        '[PLACEHOLDER — Investment readiness assessment]',
        '[PLACEHOLDER — Board presentation frameworks]',
        '[PLACEHOLDER — Strategic partnership evaluation]'
      ]
    }
  ];

  const engagementModels = [
    {
      title: 'Sprint Projects',
      description: '[PLACEHOLDER] Focused 4-12 week engagements to solve specific strategic challenges with clear deliverables'
    },
    {
      title: 'Retained Advisory',
      description: '[PLACEHOLDER] Ongoing strategic partnership with monthly retainer for continuous strategic support'
    },
    {
      title: 'Workshop-Based Sessions',
      description: '[PLACEHOLDER] Structured workshops and bootcamps for teams on specific topics like strategy, GTM, or fundraising'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">Business Advisory</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              [PLACEHOLDER — Strategic Growth & Business Advisory]
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              [PLACEHOLDER — Integrated advisory on strategy, execution, and business design to help 
              founders and CXOs navigate growth challenges and build sustainable businesses.]
            </p>
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white"
              onClick={() => window.location.href = '/#contact'}
            >
              Discuss Your Growth Challenges
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Problem Statements */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Problem Statements We Solve</h2>
            <p className="text-xl text-slate-400">Common growth challenges we help businesses address</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {problemStatements.map((problem, index) => {
              const IconComponent = problem.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-amber-500" />
                    </div>
                    <CardTitle className="text-lg text-white">{problem.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 text-sm leading-relaxed">{problem.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Service Pillars</h2>
            <p className="text-xl text-slate-400">Comprehensive advisory across strategy and execution</p>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            {servicePillars.map((pillar, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3">{pillar.title}</h3>
                  <p className="text-slate-400 mb-6 leading-relaxed">{pillar.description}</p>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-3">Typical Deliverables:</h4>
                    <ul className="space-y-2">
                      {pillar.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-start text-slate-400 text-sm">
                          <span className="text-amber-500 mr-2">•</span>
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Engagement Models</h2>
            <p className="text-xl text-slate-400">Flexible approaches to fit your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {engagementModels.map((model, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                <CardHeader>
                  <CardTitle className="text-xl text-white">{model.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 text-sm leading-relaxed">{model.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-amber-600 to-orange-600 border-0 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Schedule a Discovery Call
              </h2>
              <p className="text-xl text-amber-50 mb-8">
                Let's discuss your growth challenges and explore how we can help
              </p>
              <Button 
                size="lg" 
                className="bg-white text-amber-600 hover:bg-amber-50"
                onClick={() => window.location.href = '/#contact'}
              >
                Book a Discovery Session
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BusinessAdvisoryPage;
