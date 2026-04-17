import React, { useState } from 'react';
import { Play, Mic, Youtube, Music2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PodcastsPage = () => {
  const [selectedTheme, setSelectedTheme] = useState('All');

  const themes = ['All', 'Fundraising', 'Strategy', 'Founder Journeys'];

  const episodes = [
    {
      id: 1,
      title: '[PLACEHOLDER — From Idea to Series A: A Founder\'s Journey]',
      description: '[PLACEHOLDER — Conversation with a founder on navigating the early stages, fundraising challenges, and building for scale]',
      guest: '[PLACEHOLDER — Guest Name]',
      duration: '42 min',
      theme: 'Founder Journeys',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      id: 2,
      title: '[PLACEHOLDER — The Art of M&A: Lessons from 50+ Transactions]',
      description: '[PLACEHOLDER — Deep dive into M&A strategy, deal structuring, and common pitfalls with our investment banking team]',
      guest: 'Sunny Garg',
      duration: '38 min',
      theme: 'Strategy',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      id: 3,
      title: '[PLACEHOLDER — Fundraising in 2025: What Investors are Looking For]',
      description: '[PLACEHOLDER — Expert insights on current investor sentiment, key metrics, and fundraising strategies that work]',
      guest: 'Abhishek Chauhan',
      duration: '45 min',
      theme: 'Fundraising',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      id: 4,
      title: '[PLACEHOLDER — Building a Scalable GTM Engine]',
      description: '[PLACEHOLDER — Practical frameworks for go-to-market strategy, sales processes, and customer acquisition]',
      guest: '[PLACEHOLDER — Guest Name]',
      duration: '50 min',
      theme: 'Strategy',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      id: 5,
      title: '[PLACEHOLDER — The Psychology of Founder Burnout]',
      description: '[PLACEHOLDER — Candid discussion on mental health, work-life balance, and building sustainable businesses]',
      guest: '[PLACEHOLDER — Guest Name]',
      duration: '48 min',
      theme: 'Founder Journeys',
      spotifyUrl: '#',
      youtubeUrl: '#'
    }
  ];

  const filteredEpisodes = selectedTheme === 'All' 
    ? episodes 
    : episodes.filter(ep => ep.theme === selectedTheme);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">Insights</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Podcasts
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Conversations with founders, investors, and business leaders on fundraising, strategy, and the entrepreneurial journey
            </p>
          </div>
        </div>
      </section>

      {/* Theme Filter */}
      <section className="py-12 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto flex flex-wrap gap-3 justify-center">
            {themes.map(theme => (
              <Button
                key={theme}
                variant={selectedTheme === theme ? 'default' : 'outline'}
                className={selectedTheme === theme ? 'bg-amber-600 hover:bg-amber-700' : 'border-slate-600 text-slate-300 hover:bg-slate-800'}
                onClick={() => setSelectedTheme(theme)}
              >
                {theme}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Episodes List */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-6">
            {filteredEpisodes.map((episode) => (
              <Card key={episode.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                        <Mic className="h-12 w-12 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="border-amber-500/30 text-amber-500">
                              {episode.theme}
                            </Badge>
                            <span className="text-slate-400 text-sm">{episode.duration}</span>
                          </div>
                          <h3 className="text-xl font-semibold text-white mb-2">{episode.title}</h3>
                          {episode.guest && (
                            <p className="text-slate-400 text-sm mb-2">
                              Guest: <span className="text-amber-500">{episode.guest}</span>
                            </p>
                          )}
                          <p className="text-slate-400 text-sm leading-relaxed">{episode.description}</p>
                        </div>
                      </div>
                      <div className="flex gap-3 mt-4">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => window.open(episode.spotifyUrl, '_blank')}
                        >
                          <Music2 className="h-4 w-4 mr-2" />
                          Spotify
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-red-600 hover:bg-red-700"
                          onClick={() => window.open(episode.youtubeUrl, '_blank')}
                        >
                          <Youtube className="h-4 w-4 mr-2" />
                          YouTube
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEpisodes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-400">No episodes found for this theme</p>
            </div>
          )}
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="bg-slate-800/30 border-slate-700">
              <CardContent className="p-6">
                <p className="text-slate-400 text-sm text-center">
                  [PLACEHOLDER — All Spotify and YouTube links need to be replaced with actual podcast URLs]
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default PodcastsPage;
