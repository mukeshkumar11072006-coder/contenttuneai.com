import { motion } from "framer-motion";
import { Music, Disc3, Heart, Activity, Clock, ExternalLink, PlayCircle } from "lucide-react";
import { GlassCard, Badge, GradientButton } from "@/components/ui/premium";

// Define local interfaces corresponding to schemas
interface SongItem {
  title: string;
  artist: string;
  mood: string;
  reason: string;
  youtubeSearch: string;
}

interface MusicItem {
  title: string;
  genre: string;
  mood: string;
  bpm: string;
  reason: string;
  youtubeSearch: string;
}

interface VideoMusicItem {
  title: string;
  genre: string;
  mood: string;
  duration: string;
  bpm: string;
  suitableFor: string;
  youtubeSearch: string;
}

interface TrendingItem {
  title: string;
  category: string;
  platform: string;
  description: string;
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const getYoutubeUrl = (query: string) => {
  if (query.startsWith('http')) return query;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
};

export function SongCard({ song }: { song: SongItem }) {
  return (
    <motion.div variants={itemVariants} className="h-full">
      <GlassCard glow className="flex flex-col h-full relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Music className="w-24 h-24 text-primary" />
        </div>
        <div className="flex-1 z-10">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white line-clamp-2 pr-4">{song.title}</h3>
            <Badge variant="default" className="shrink-0"><Heart className="w-3 h-3 mr-1"/>{song.mood}</Badge>
          </div>
          <p className="text-secondary font-medium mb-4 flex items-center">
            <Disc3 className="w-4 h-4 mr-2" /> {song.artist}
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{song.reason}</p>
        </div>
        <div className="mt-auto z-10 pt-4 border-t border-white/10">
          <a href={getYoutubeUrl(song.youtubeSearch)} target="_blank" rel="noreferrer" className="block">
            <GradientButton variant="secondary" className="w-full h-10 text-sm">
              <PlayCircle className="w-4 h-4 mr-2 text-primary" />
              Listen on YouTube
            </GradientButton>
          </a>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function MusicCard({ music }: { music: MusicItem }) {
  return (
    <motion.div variants={itemVariants} className="h-full">
      <GlassCard glow className="flex flex-col h-full relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Activity className="w-24 h-24 text-accent" />
        </div>
        <div className="flex-1 z-10">
          <h3 className="text-xl font-bold text-white line-clamp-2 mb-3">{music.title}</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="accent">{music.genre}</Badge>
            <Badge variant="default"><Heart className="w-3 h-3 mr-1"/>{music.mood}</Badge>
            <Badge variant="secondary"><Activity className="w-3 h-3 mr-1"/>{music.bpm}</Badge>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{music.reason}</p>
        </div>
        <div className="mt-auto z-10 pt-4 border-t border-white/10">
          <a href={getYoutubeUrl(music.youtubeSearch)} target="_blank" rel="noreferrer" className="block">
            <GradientButton variant="secondary" className="w-full h-10 text-sm">
              <PlayCircle className="w-4 h-4 mr-2 text-accent" />
              Find Track
            </GradientButton>
          </a>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function VideoMusicCard({ music }: { music: VideoMusicItem }) {
  return (
    <motion.div variants={itemVariants} className="h-full">
      <GlassCard glow className="flex flex-col h-full relative overflow-hidden group border-l-4 border-l-secondary">
        <div className="flex-1 z-10">
          <h3 className="text-xl font-bold text-white mb-2">{music.title}</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="accent">{music.genre}</Badge>
            <Badge variant="secondary"><Clock className="w-3 h-3 mr-1"/>{music.duration}</Badge>
            <Badge variant="default">{music.bpm}</Badge>
          </div>
          <div className="bg-white/5 rounded-lg p-3 mb-4">
            <p className="text-xs text-white/50 uppercase tracking-wider font-semibold mb-1">Suitable For</p>
            <p className="text-sm text-foreground">{music.suitableFor}</p>
          </div>
        </div>
        <div className="mt-auto z-10 pt-2">
          <a href={getYoutubeUrl(music.youtubeSearch)} target="_blank" rel="noreferrer" className="block">
            <GradientButton variant="secondary" className="w-full h-10 text-sm">
              <PlayCircle className="w-4 h-4 mr-2 text-secondary" />
              Preview Audio
            </GradientButton>
          </a>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function TrendingCard({ item, rank }: { item: TrendingItem, rank: number }) {
  return (
    <motion.div variants={itemVariants}>
      <GlassCard glow className="flex items-center gap-4 group">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-2xl font-display font-bold text-white/80 group-hover:text-primary transition-colors shrink-0">
          {rank}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-bold text-white truncate">{item.title}</h4>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="accent" className="text-[10px] py-0">{item.platform}</Badge>
            <span className="text-xs text-muted-foreground truncate">{item.category}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
        </div>
      </GlassCard>
    </motion.div>
  );
}
