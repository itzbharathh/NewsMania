import { useState, useEffect } from 'react';
import { Search, Globe, TrendingUp, Smartphone, Laptop, Monitor } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import NewsLoadingSkeleton from '@/components/NewsLoadingSkeleton';

interface NewsArticle {
  id: number;
  headline: string;
  source: string;
  category: string;
  timestamp: string;
  country: string;
  url: string;
  description?: string;
  urlToImage?: string;
}

const categories = ["all", "technology", "business", "science", "health", "entertainment", "sports"];

const Headlines = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [newsData, setNewsData] = useState<NewsArticle[]>([]);
  const [filteredNews, setFilteredNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const { toast } = useToast();

  const fetchNews = async (category: string = "all") => {
    const isInitialLoad = newsData.length === 0;
    
    if (isInitialLoad) {
      setLoading(true);
    } else {
      setCategoryLoading(true);
    }
    
    try {
      console.log('Fetching news for category:', category);
      
      const { data, error } = await supabase.functions.invoke('fetch-news', {
        body: {
          category: category,
          country: 'us',
          pageSize: 50
        }
      });

      if (error) {
        console.error('Supabase function error:', error);
        throw error;
      }

      console.log('News data received:', data);

      if (data && data.articles) {
        setNewsData(data.articles);
        setTotalResults(data.totalResults || data.articles.length);
      } else {
        throw new Error('No articles received from API');
      }
    } catch (error) {
      console.error('Error fetching news:', error);
      toast({
        title: "Error fetching news",
        description: "Failed to load latest headlines. Please try again.",
        variant: "destructive",
      });
      setNewsData([]);
    } finally {
      setLoading(false);
      setCategoryLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    let filtered = newsData;
    
    if (searchTerm) {
      filtered = filtered.filter(news => 
        news.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.source.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredNews(filtered);
  }, [searchTerm, newsData]);

  const getCategoryColor = (category: string) => {
    const colors = {
      "Technology": "bg-blue-500/10 text-blue-400 border-blue-500/20",
      "Business": "bg-green-500/10 text-green-400 border-green-500/20",
      "Science": "bg-purple-500/10 text-purple-400 border-purple-500/20",
      "Health": "bg-red-500/10 text-red-400 border-red-500/20",
      "Entertainment": "bg-pink-500/10 text-pink-400 border-pink-500/20",
      "Sports": "bg-orange-500/10 text-orange-400 border-orange-500/20"
    };
    return colors[category as keyof typeof colors] || "bg-gray-500/10 text-gray-400 border-gray-500/20";
  };

  const handleHeadlineClick = (url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const formatCategoryDisplay = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <Link to="/" className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
                <Globe className="w-6 h-6 text-white" />
              </Link>
              <div>
                <Link to="/">
                  <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    NewsMANIA
                  </h1>
                </Link>
                <p className="text-slate-400 text-sm">Global Headlines • Real-time</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search headlines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-cyan-500 focus:ring-cyan-500/20 transition-all duration-200"
              />
            </div>

            {/* Device Icons */}
            <div className="hidden lg:flex items-center gap-2 text-slate-400">
              <Smartphone className="w-4 h-4" />
              <Laptop className="w-4 h-4" />
              <Monitor className="w-4 h-4" />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryChange(category)}
                disabled={categoryLoading}
                className={
                  selectedCategory === category
                    ? "bg-cyan-600 hover:bg-cyan-700 text-white border-cyan-500 transition-all duration-200"
                    : "bg-slate-800/50 hover:bg-slate-700 text-slate-300 border-slate-600 transition-all duration-200"
                }
              >
                {categoryLoading && selectedCategory === category ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                ) : null}
                {formatCategoryDisplay(category)}
              </Button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Bar */}
        <div className="flex items-center justify-between mb-8 p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <span className="text-slate-300">
              {loading ? 'Loading...' : `${filteredNews.length} Headlines Available`}
            </span>
            {selectedCategory !== "all" && !loading && (
              <span className="text-cyan-400 font-medium">
                • {formatCategoryDisplay(selectedCategory)}
              </span>
            )}
          </div>
          <div className="text-sm text-slate-400">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              weekday: 'long',
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} at {new Date().toLocaleTimeString()}
          </div>
        </div>

        {/* Loading State */}
        {loading && <NewsLoadingSkeleton />}

        {/* Category Loading Overlay */}
        {categoryLoading && !loading && (
          <div className="relative">
            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm rounded-xl flex items-center justify-center z-10">
              <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-slate-300">Loading {formatCategoryDisplay(selectedCategory)} headlines...</span>
              </div>
            </div>
            <div className="opacity-30">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredNews.map((news) => (
                  <Card
                    key={news.id}
                    className="group bg-slate-800/40 border-slate-700/50"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <Badge className={getCategoryColor(news.category)}>
                          {news.category}
                        </Badge>
                        <span className="text-xs text-slate-400">{news.timestamp}</span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-white mb-3 leading-tight">
                        {news.headline}
                      </h3>

                      {news.description && (
                        <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                          {news.description}
                        </p>
                      )}
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-400">{news.source}</span>
                        <span className="text-cyan-400 font-medium">{news.country}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* News Grid */}
        {!loading && !categoryLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
            {filteredNews.map((news, index) => (
              <Card
                key={news.id}
                className="group bg-slate-800/40 border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/10 cursor-pointer"
                onClick={() => handleHeadlineClick(news.url)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={getCategoryColor(news.category)}>
                      {news.category}
                    </Badge>
                    <span className="text-xs text-slate-400">{news.timestamp}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-3 leading-tight group-hover:text-cyan-400 transition-colors duration-200">
                    {news.headline}
                  </h3>

                  {news.description && (
                    <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                      {news.description}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">{news.source}</span>
                    <span className="text-cyan-400 font-medium">{news.country}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !categoryLoading && filteredNews.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 inline-block">
              <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No headlines found</h3>
              <p className="text-slate-400">
                {searchTerm 
                  ? `No results for "${searchTerm}"` 
                  : `No ${formatCategoryDisplay(selectedCategory)} headlines available`
                }
              </p>
              <p className="text-slate-500 text-sm mt-2">Try adjusting your search or category filter</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-700/50 bg-slate-900/50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300 font-semibold">NewsMANIA</span>
            </div>
            <p className="text-slate-400 text-sm">
              Real-time global news aggregation • Powered by NewsAPI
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

export default Headlines;
