import React from 'react';
import { ArrowRight, Target, TrendingUp, Users, CheckCircle2, DollarSign, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Header from '../components/Header';
import Footer from '../components/Footer';

const FundraisingPage = () => {
  const segments = [
    {
      title: 'Early-Stage Founders',
      description: '[PLACEHOLDER] Supporting pre-seed and seed-stage startups in articulating their vision and securing initial capital'
    },
    {
      title: 'Growth-Stage Startups',
      description: '[PLACEHOLDER] Helping scale-ups raise Series A, B, and beyond with structured investor engagement'
    },
    {
      title: 'MSMEs',
      description: '[PLACEHOLDER] Enabling small and medium enterprises to access growth capital for expansion'
    },
    {
      title: 'Corporate Ventures',
      description: '[PLACEHOLDER] Supporting corporate ventures and innovation units in securing strategic funding'
    }
  ];

  const services = [
    {
      icon: Target,
      title: 'Investment Readiness Assessment',
      description: '[PLACEHOLDER] Evaluate your business readiness for fundraising and identify gaps in your investment story, financial metrics, and organizational structure'
    },
    {
      icon: FileText,
      title: 'Pitch Narrative & Deck Articulation',
      description: '[PLACEHOLDER] Craft compelling investment narratives and pitch decks that resonate with investors and communicate your value proposition effectively'
    },
    {
      icon: DollarSign,
      title: 'Financial Modelling & Scenario Planning',
      description: '[PLACEHOLDER] Build robust financial models with revenue projections, unit economics, and scenario analysis to support valuation discussions'
    },
    {
      icon: Users,
      title: 'Investor Mapping & Outreach',
      description: '[PLACEHOLDER] Identify and map relevant investors aligned with your sector, stage, and geography, and manage systematic outreach'
    },
    {
      icon: TrendingUp,
      title: 'Deal Structuring & Negotiation Support',
      description: '[PLACEHOLDER] Provide strategic guidance on deal terms, valuation, and negotiation to ensure favorable outcomes'
    },
    {
      icon: CheckCircle2,
      title: 'Term Sheet to Closure Support',
      description: '[PLACEHOLDER] Navigate due diligence, documentation, and legal processes to achieve successful deal closure'
    }
  ];

  const process = [
    {
      number: '01',
      title: '[PLACEHOLDER — Discovery & Assessment]',
      description: '[PLACEHOLDER — Understand your business, growth trajectory, and capital requirements. Assess fundraising readiness.]'
    },
    {
      number: '02',
      title: '[PLACEHOLDER — Strategy & Positioning]',
      description: '[PLACEHOLDER — Define fundraising strategy, investor targeting, and positioning. Develop investment narrative.]'
    },
    {
      number: '03',
      title: '[PLACEHOLDER — Materials & Preparation]',
      description: '[PLACEHOLDER — Create pitch deck, financial model, and supporting materials. Prepare management for investor interactions.]'
    },
    {
      number: '04',
      title: '[PLACEHOLDER — Investor Engagement]',
      description: '[PLACEHOLDER — Execute targeted outreach, manage investor meetings, and coordinate due diligence process.]'
    },
    {
      number: '05',
      title: '[PLACEHOLDER — Negotiation & Closure]',
      description: '[PLACEHOLDER — Support term sheet negotiations, documentation review, and transaction closure.]'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">Investment Banking</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              [PLACEHOLDER — Fundraising Advisory]
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              [PLACEHOLDER — We support startups, MSMEs, and corporates through every stage of their 
              capital raise journey — from investment readiness to successful closure.]
            </p>
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white"
              onClick={() => window.location.href = '/#contact'}
            >
              Talk to Us About Your Raise
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Who We Work With</h2>
            <p className="text-xl text-slate-400">Supporting diverse businesses at every growth stage</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {segments.map((segment, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                <CardHeader>
                  <CardTitle className="text-xl text-white">{segment.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-400 text-sm leading-relaxed">{segment.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What We Do</h2>
            <p className="text-xl text-slate-400">End-to-end fundraising advisory services</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-amber-500" />
                    </div>
                    <CardTitle className="text-lg text-white">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How We Work</h2>
            <p className="text-xl text-slate-400">Our structured fundraising process</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {process.map((step, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-amber-500">{step.number}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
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
                Ready to Discuss Your Fundraise?
              </h2>
              <p className="text-xl text-amber-50 mb-8">
                Let's explore how we can support your capital raise journey
              </p>
              <Button 
                size="lg" 
                className="bg-white text-amber-600 hover:bg-amber-50"
                onClick={() => window.location.href = '/#contact'}
              >
                Schedule a Consultation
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

export default FundraisingPage;
