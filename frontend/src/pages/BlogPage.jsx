import React from 'react';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: '[PLACEHOLDER — The Fundraising Landscape in India: 2025 Outlook]',
      excerpt: '[PLACEHOLDER — An analysis of fundraising trends, investor appetite, and what founders should expect in the current market climate...]',
      category: 'Fundraising',
      date: 'March 20, 2025',
      author: 'Abhishek Chauhan',
      slug: 'fundraising-landscape-2025',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
    },
    {
      id: 2,
      title: '[PLACEHOLDER — M&A as a Growth Strategy for MSMEs]',
      excerpt: '[PLACEHOLDER — How small and medium enterprises can leverage mergers and acquisitions to accelerate growth and market presence...]',
      category: 'M&A',
      date: 'March 15, 2025',
      author: 'Sunny Garg',
      slug: 'ma-strategy-msmes',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=500&fit=crop'
    },
    {
      id: 3,
      title: '[PLACEHOLDER — Building a Scalable GTM Engine: Lessons from Growth-Stage Startups]',
      excerpt: '[PLACEHOLDER — Key insights on designing go-to-market strategies that scale efficiently and drive sustainable growth...]',
      category: 'Strategy',
      date: 'March 10, 2025',
      author: 'Abhishek Chauhan',
      slug: 'scalable-gtm-engine',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop'
    },
    {
      id: 4,
      title: '[PLACEHOLDER — The Founder Mindset: Balancing Vision and Execution]',
      excerpt: '[PLACEHOLDER — Exploring the psychological and practical challenges founders face when scaling businesses...]',
      category: 'Founder Journey',
      date: 'March 5, 2025',
      author: 'Rohit Singh',
      slug: 'founder-mindset',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=500&fit=crop'
    },
    {
      id: 5,
      title: '[PLACEHOLDER — Valuation 101: Understanding Key Metrics for Fundraising]',
      excerpt: '[PLACEHOLDER — A practical guide to business valuation methods and metrics that matter to investors...]',
      category: 'Fundraising',
      date: 'February 28, 2025',
      author: 'Sunny Garg',
      slug: 'valuation-101',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=500&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      {/* Hero Section */}
      <section className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-amber-500/10 text-amber-500 border-amber-500/20">Insights</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Blog
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Insights on fundraising, M&A, strategy, and the founder journey from the Samvedanam team
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all group overflow-hidden">
                <div className="h-56 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="outline" className="border-amber-500/30 text-amber-500">
                      <Tag className="h-3 w-3 mr-1" />
                      {post.category}
                    </Badge>
                    <span className="text-slate-400 text-sm flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.date}
                    </span>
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
                    <div className="flex items-center text-slate-400 text-sm">
                      <User className="h-4 w-4 mr-2" />
                      {post.author}
                    </div>
                    <Button 
                      variant="ghost" 
                      className="text-amber-500 hover:text-amber-400 hover:bg-slate-700"
                      onClick={() => window.location.href = `/blog/${post.slug}`}
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="mt-12 flex justify-center">
            <div className="flex gap-2">
              <Button variant="outline" className="border-slate-600 text-slate-300" disabled>
                Previous
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300 bg-amber-600/20">
                1
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300">
                2
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300">
                3
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300">
                Next
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BlogPage;
