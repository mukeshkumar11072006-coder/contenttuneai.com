import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/premium";
import { SongCard, MusicCard } from "@/components/cards/ItemCards";
import type { SuggestionResponse } from "@workspace/api-client-react/src/generated/api.schemas";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export function ResultsDisplay({ data }: { data: SuggestionResponse }) {
  if (!data) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-12 space-y-12"
    >
      {/* Analysis Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-display font-bold">Analysis Complete <Sparkles className="inline-block w-6 h-6 text-primary ml-2 mb-1" /></h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-muted-foreground">Detected Mood:</span>
          <Badge variant="default" className="text-sm px-4 py-1">{data.detectedMood}</Badge>
          <span className="text-muted-foreground ml-4">Topic:</span>
          <Badge variant="accent" className="text-sm px-4 py-1">{data.detectedTopic}</Badge>
        </div>
      </div>

      {/* Recommended Songs */}
      {data.songs && data.songs.length > 0 && (
        <div>
          <h3 className="text-2xl font-display font-bold mb-6 border-b border-white/10 pb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Vocal Tracks</span> & Songs
          </h3>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {data.songs.map((song, i) => (
              <SongCard key={i} song={song} />
            ))}
          </motion.div>
        </div>
      )}

      {/* Recommended Music */}
      {data.music && data.music.length > 0 && (
        <div>
          <h3 className="text-2xl font-display font-bold mb-6 border-b border-white/10 pb-2 mt-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">Background Music</span> & Instrumentals
          </h3>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {data.music.map((music, i) => (
              <MusicCard key={i} music={music} />
            ))}
          </motion.div>
        </div>
      )}

      {/* Related Topics */}
      {data.relatedTopics && data.relatedTopics.length > 0 && (
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-muted-foreground mb-4">Related Themes to Explore</p>
          <div className="flex flex-wrap justify-center gap-2">
            {data.relatedTopics.map((topic, i) => (
              <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/70 hover:text-white hover:border-white/30 transition-colors cursor-default">
                #{topic}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
