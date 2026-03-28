import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard, PremiumInput, GradientButton, Badge } from "@/components/ui/premium";
import { useGetVideoSuggestions } from "@workspace/api-client-react";
import { VideoMusicCard } from "@/components/cards/ItemCards";
import { Loader2, Video, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function VideoForm() {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState<number>(5);
  const [language, setLanguage] = useState("Hindi");
  const { toast } = useToast();

  const { mutate, data, isPending } = useGetVideoSuggestions({
    mutation: {
      onError: () => {
        toast({
          title: "Analysis Failed",
          description: "Could not generate BGM suggestions. Please try again.",
          variant: "destructive"
        });
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast({ title: "Input Required", description: "Please enter the video topic." });
      return;
    }
    mutate({ data: { topic, durationMinutes: duration, language } });
  };

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      <GlassCard className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-display font-bold flex items-center">
            <Video className="w-6 h-6 mr-3 text-accent" />
            Background Music for Long Videos
          </h2>
          <p className="text-muted-foreground mt-2">Get paced, structured BGM recommendations for videos between 1 to 15 minutes.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Video Topic or Story</label>
            <PremiumInput 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="E.g. A travel vlog through the mountains of Manali..."
            />
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-white/80">Duration: <span className="text-accent font-bold text-lg ml-2">{duration} mins</span></label>
            </div>
            
            <div className="relative w-full h-2 bg-white/10 rounded-full">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                style={{ width: `${(duration / 15) * 100}%` }}
              />
              <input 
                type="range" 
                min="1" 
                max="15" 
                step="1"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value))}
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div 
                className="absolute top-1/2 -mt-3 w-6 h-6 bg-white border-2 border-accent rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)] pointer-events-none transition-all"
                style={{ left: `calc(${(duration / 15) * 100}% - 12px)` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground font-medium">
              <span>1 min (Shorts/Reels)</span>
              <span>15 mins (Long form)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-end pt-4 border-t border-white/5">
            <div className="space-y-2 w-full sm:w-48">
              <label className="text-sm font-medium text-white/80">Language focus</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="flex h-12 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm text-foreground focus:border-accent/50 focus:ring-4 focus:ring-accent/20 backdrop-blur-sm transition-all outline-none"
              >
                <option value="Hindi" className="bg-card">Hindi</option>
                <option value="English" className="bg-card">English</option>
              </select>
            </div>
            
            <GradientButton 
              type="submit" 
              disabled={isPending}
              className="w-full sm:w-auto sm:ml-auto bg-gradient-to-r from-accent to-primary"
            >
              {isPending ? (
                <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Orchestrating...</>
              ) : (
                "Get BGM Structure"
              )}
            </GradientButton>
          </div>
        </form>
      </GlassCard>

      {/* Video Results View */}
      {data && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 space-y-8"
        >
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-display font-bold">Soundtrack Structured <Sparkles className="inline-block w-6 h-6 text-accent ml-2 mb-1" /></h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="text-muted-foreground">Video Mood:</span>
              <Badge variant="default" className="text-sm px-4 py-1">{data.detectedMood}</Badge>
              <span className="text-muted-foreground ml-4">Category:</span>
              <Badge variant="accent" className="text-sm px-4 py-1">{data.durationCategory}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.backgroundMusic.map((music, i) => (
              <VideoMusicCard key={i} music={music} />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
