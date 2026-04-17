import React, { useState } from 'react';
import { TrendingUp, Building2, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const LiveDealsPage = () => {
  const [showInterestForm, setShowInterestForm] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [interestForm, setInterestForm] = useState({
    name: '',
    email: '',
    investorType: '',
    chequeSize: '',
    notes: ''
  });

  const deals = [
    {
      id: 1,
      sector: '[PLACEHOLDER — FinTech]',
      stage: '[PLACEHOLDER — Series A]',
      description: '[PLACEHOLDER — Digital lending platform targeting underserved MSME segment with proprietary credit scoring]',
      type: 'Fundraising',
      badge: 'Active'
    },
    {
      id: 2,
      sector: '[PLACEHOLDER — HealthTech]',
      stage: '[PLACEHOLDER — Seed]',
      description: '[PLACEHOLDER — AI-powered diagnostics platform for rural healthcare with government partnerships]',
      type: 'Fundraising',
      badge: 'Active'
    },
    {
      id: 3,
      sector: '[PLACEHOLDER — D2C Consumer]',
      stage: '[PLACEHOLDER — M&A]',
      description: '[PLACEHOLDER — Profitable direct-to-consumer brand in personal care seeking strategic acquirer]',
      type: 'M&A',
      badge: 'Active'
    },
    {
      id: 4,
      sector: '[PLACEHOLDER — SaaS]',
      stage: '[PLACEHOLDER — Series B]',
      description: '[PLACEHOLDER — B2B SaaS platform for enterprise workflow automation with strong ARR growth]',
      type: 'Fundraising',
      badge: 'Active'
    }
  ];

  const handleInterestClick = (deal) => {
    setSelectedDeal(deal);
    setShowInterestForm(true);
  };

  const handleSubmitInterest = async (e) => {
    e.preventDefault();
    // [PLACEHOLDER — REPLACE WITH GOOGLE SHEETS API]
    // Google Sheet URL: https://docs.google.com/spreadsheets/d/REPLACE_WITH_SHEET_ID
    console.log('Interest submitted for deal:', selectedDeal, interestForm);
    toast.success('Thank you for your interest! We\'ll share details shortly.');
    setInterestForm({ name: '', email: '', investorType: '', chequeSize: '', notes: '' });
    setShowInterestForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">For Investors & Partners</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Live Deals & Mandates
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Curated investment opportunities and M&A mandates across sectors and stages. 
              Detailed information is shared after a formal introduction.
            </p>
          </div>
        </div>
      </section>

      {/* Deals List */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-6">
            {deals.map((deal) => (
              <Card key={deal.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                          {deal.badge}
                        </Badge>
                        <Badge variant="outline" className="border-amber-500/30 text-amber-500">
                          {deal.type}
                        </Badge>
                      </div>
                      <CardTitle className="text-2xl text-white mb-2">
                        {deal.sector}
                      </CardTitle>
                      <CardDescription className="text-slate-400 text-lg">
                        {deal.stage}
                      </CardDescription>
                    </div>
                    <Button 
                      className="bg-amber-600 hover:bg-amber-700"
                      onClick={() => handleInterestClick(deal)}
                    >
                      I'm Interested
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 leading-relaxed">{deal.description}</p>
                  <div className="mt-6 flex items-center gap-6 text-sm text-slate-400">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      {deal.sector}
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      {deal.stage}
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      {deal.type}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-12 max-w-5xl mx-auto">
            <Card className="bg-slate-800/30 border-slate-700">
              <CardContent className="p-6">
                <p className="text-slate-400 text-sm text-center leading-relaxed">
                  <strong className="text-slate-300">Disclaimer:</strong> Information shown is indicative and high-level. 
                  Detailed information including financials, business plans, and management details are shared only 
                  after a formal introduction and mutual NDA.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interest Form Modal */}
      {showInterestForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="bg-slate-800 border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Express Interest</CardTitle>
              <CardDescription className="text-slate-400">
                {selectedDeal?.sector} — {selectedDeal?.stage}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitInterest} className="space-y-4">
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
                    placeholder="Investor Type (VC/Angel/PE/Corporate) *"
                    value={interestForm.investorType}
                    onChange={(e) => setInterestForm({...interestForm, investorType: e.target.value})}
                    required
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                  <Input
                    placeholder="Typical Cheque Size / AUM"
                    value={interestForm.chequeSize}
                    onChange={(e) => setInterestForm({...interestForm, chequeSize: e.target.value})}
                    className="bg-slate-700/50 border-slate-600 text-white"
                  />
                </div>
                <Textarea
                  placeholder="Additional Notes"
                  value={interestForm.notes}
                  onChange={(e) => setInterestForm({...interestForm, notes: e.target.value})}
                  rows={3}
                  className="bg-slate-700/50 border-slate-600 text-white"
                />
                <div className="flex gap-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="flex-1 border-slate-600 text-slate-300"
                    onClick={() => setShowInterestForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 bg-amber-600 hover:bg-amber-700">
                    Submit Interest
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default LiveDealsPage;
