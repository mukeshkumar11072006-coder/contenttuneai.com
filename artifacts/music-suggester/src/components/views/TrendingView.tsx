import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/premium";
import { useGetTrending } from "@workspace/api-client-react";
import { TrendingCard } from "@/components/cards/ItemCards";
import { Flame, Loader2, Music, Hash, Activity } from "lucide-react";

export function TrendingView() {
  const [topicFilter, setTopicFilter] = useState("");
  
  const { data, isLoading, isError } = useGetTrending(
    topicFilter ? { topic: topicFilter } : undefined
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="space-y-12 w-full max-w-6xl mx-auto">
      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-white/10">
        <div>
          <h2 className="text-3xl font-display font-bold flex items-center">
            <Flame className="w-8 h-8 mr-3 text-orange-500 fill-orange-500" />
            Trending Right Now
          </h2>
          <p className="text-muted-foreground mt-2">Discover what's viral across platforms to boost your content.</p>
        </div>
        
        <div className="w-full md:w-72">
          <input
            type="text"
            placeholder="Filter by topic (e.g. fitness, tech)..."
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-sm text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 backdrop-blur-md outline-none transition-all"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="w-12 h-12 mb-4 animate-spin text-primary" />
          <p>Analyzing global trends...</p>
        </div>
      ) : isError ? (
        <div className="text-center py-20 text-destructive">
          <p>Failed to load trending data. Please try again.</p>
        </div>
      ) : data ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Trending Songs Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Music className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Trending Songs</h3>
            </div>
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-4">
              {data.trendingSongs.map((item, i) => (
                <TrendingCard key={`song-${i}`} item={item} rank={i + 1} />
              ))}
            </motion.div>
          </div>

          {/* Trending Music Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="p-2 rounded-lg bg-accent/20 text-accent">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Viral Audio/BGM</h3>
            </div>
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-4">
              {data.trendingMusic.map((item, i) => (
                <TrendingCard key={`music-${i}`} item={item} rank={i + 1} />
              ))}
            </motion.div>
          </div>

          {/* Trending Topics Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-white/10">
              <div className="p-2 rounded-lg bg-secondary/20 text-secondary">
                <Hash className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Content Topics</h3>
            </div>
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-4">
              {data.trendingTopics.map((item, i) => (
                <TrendingCard key={`topic-${i}`} item={item} rank={i + 1} />
              ))}
            </motion.div>
          </div>

        </div>
      ) : null}
    </div>
  );
}
