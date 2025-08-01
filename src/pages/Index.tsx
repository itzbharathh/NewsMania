
import { useEffect, useRef } from 'react';
import { Globe, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Index = () => {
  const headlinesLinkRef = useRef<HTMLAnchorElement>(null);

  // Auto-scroll to headlines link after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (headlinesLinkRef.current) {
        headlinesLinkRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'center'
        });
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  NewsMANIA
                </h1>
                <p className="text-slate-400 text-sm">Global Headlines • Real-time</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Welcome to NewsMANIA
            </h1>
            <p className="text-xl lg:text-2xl text-slate-300 mb-8">
              Your gateway to global headlines, real-time updates, and breaking news from around the world
            </p>
          </div>
          
          <div className="relative bg-slate-800/40 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm mb-12">
            <Quote className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
            <blockquote className="text-lg lg:text-xl text-slate-200 italic font-medium leading-relaxed mb-4">
              "Stay informed, stay ahead. NewsMANIA brings you the pulse of the world - where every headline matters and every story connects us to the global narrative."
            </blockquote>
            <div className="flex items-center justify-center gap-2 text-slate-400">
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
              <span className="text-sm font-semibold text-cyan-400">NewsMANIA</span>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            </div>
          </div>

          {/* Headlines Link */}
          <div className="text-center">
            <Link 
              ref={headlinesLinkRef}
              to="/headlines"
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                View Latest Headlines
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-700/50 bg-slate-900/50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300 font-semibold">NewsMANIA</span>
            </div>
            <p className="text-slate-400 text-sm">
              Real-time global news aggregation • Optimized for all devices
            </p>
            <div className="flex items-center justify-center gap-4 mt-4 text-xs text-slate-500">
              <span>Mobile Optimized</span>
              <span>•</span>
              <span>Lightning Fast</span>
              <span>•</span>
              <span>Global Coverage</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
