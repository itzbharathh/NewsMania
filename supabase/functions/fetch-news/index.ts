
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { category = 'general', country = 'us', pageSize = 20, page = 1 } = await req.json().catch(() => ({}));
    
    const newsApiKey = Deno.env.get('NEWS_API_KEY');
    
    if (!newsApiKey) {
      throw new Error('NEWS_API_KEY not configured');
    }

    // Build the NewsAPI URL
    let apiUrl = `https://newsapi.org/v2/top-headlines?apiKey=${newsApiKey}&pageSize=${pageSize}&page=${page}`;
    
    if (category !== 'all') {
      apiUrl += `&category=${category}`;
    }
    
    if (country) {
      apiUrl += `&country=${country}`;
    }

    console.log('Fetching news from:', apiUrl.replace(newsApiKey, '[API_KEY]'));

    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error(`NewsAPI responded with status: ${response.status}`);
    }

    const newsData = await response.json();
    
    if (newsData.status !== 'ok') {
      throw new Error(`NewsAPI error: ${newsData.message || 'Unknown error'}`);
    }

    // Transform the data to match our format
    const transformedArticles = newsData.articles.map((article: any, index: number) => ({
      id: index + 1,
      headline: article.title || 'No title available',
      source: article.source?.name || 'Unknown Source',
      category: category === 'all' ? 'General' : category.charAt(0).toUpperCase() + category.slice(1),
      timestamp: article.publishedAt ? new Date(article.publishedAt).toLocaleString() : 'Unknown time',
      country: country?.toUpperCase() || 'Global',
      url: article.url || '#',
      description: article.description || '',
      urlToImage: article.urlToImage || null
    }));

    return new Response(JSON.stringify({
      articles: transformedArticles,
      totalResults: newsData.totalResults || 0
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in fetch-news function:', error);
    return new Response(JSON.stringify({ 
      error: error.message || 'Failed to fetch news',
      articles: [],
      totalResults: 0
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
