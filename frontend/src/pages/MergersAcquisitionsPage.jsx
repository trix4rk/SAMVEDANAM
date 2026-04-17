import React from 'react';
import { ArrowRight, ShoppingCart, TrendingUp, FileCheck, Scale, Handshake, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Header from '../components/Header';
import Footer from '../components/Footer';

const MergersAcquisitionsPage = () => {
  const buySideServices = [
    '[PLACEHOLDER — Strategy definition and acquisition rationale]',
    '[PLACEHOLDER — Target identification and screening]',
    '[PLACEHOLDER — Valuation and deal structure advisory]',
    '[PLACEHOLDER — Due diligence coordination and support]',
    '[PLACEHOLDER — Negotiation support and deal closure]'
  ];

  const sellSideServices = [
    '[PLACEHOLDER — Exit readiness assessment and preparation]',
    '[PLACEHOLDER — Buyer mapping and positioning strategy]',
    '[PLACEHOLDER — Valuation and deal structure optimization]',
    '[PLACEHOLDER — Information memorandum and materials preparation]',
    '[PLACEHOLDER — Negotiation support and transaction management]'
  ];

  const segments = [
    {
      title: 'Startups',
      description: '[PLACEHOLDER] Support for strategic acquisitions and exit planning for high-growth ventures'
    },
    {
      title: 'MSMEs',
      description: '[PLACEHOLDER] M&A advisory for small and medium enterprises seeking growth or exit'
    },
    {
      title: 'Mid-Market Corporates',
      description: '[PLACEHOLDER] Buy-side and sell-side advisory for established businesses and corporate groups'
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
              [PLACEHOLDER — Mergers & Acquisitions Advisory]
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              [PLACEHOLDER — Strategic buy-side and sell-side M&A advisory for founders and CXOs 
              looking to scale through acquisitions or achieve successful exits.]
            </p>
            <Button 
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-white"
              onClick={() => document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore M&A Possibilities
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our M&A Services</h2>
            <p className="text-xl text-slate-400">Comprehensive buy-side and sell-side advisory</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Buy-Side Advisory */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mb-4">
                  <ShoppingCart className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-white mb-2">Buy-Side Advisory</CardTitle>
                <CardDescription className="text-slate-400">
                  Supporting acquirers in strategic growth through acquisitions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {buySideServices.map((service, index) => (
                    <li key={index} className="flex items-start text-slate-300">
                      <Target className="h-5 w-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{service}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Sell-Side Advisory */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-white mb-2">Sell-Side Advisory</CardTitle>
                <CardDescription className="text-slate-400">
                  Helping sellers achieve optimal outcomes and successful exits
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {sellSideServices.map((service, index) => (
                    <li key={index} className="flex items-start text-slate-300">
                      <Target className="h-5 w-5 text-amber-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{service}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Who We Work With</h2>
            <p className="text-xl text-slate-400">M&A advisory across business stages and sectors</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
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

      {/* CTA Section */}
      <section id="cta-section" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-amber-600 to-orange-600 border-0 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <Handshake className="h-16 w-16 text-white mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4">
                Have a Confidential Conversation
              </h2>
              <p className="text-xl text-amber-50 mb-8">
                All M&A discussions are treated with strict confidentiality. Let's explore your options.
              </p>
              <Button 
                size="lg" 
                className="bg-white text-amber-600 hover:bg-amber-50"
                onClick={() => window.location.href = '/#contact'}
              >
                Schedule a Confidential Discussion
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

export default MergersAcquisitionsPage;
