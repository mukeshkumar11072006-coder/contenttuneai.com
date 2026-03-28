import { useState } from "react";
import { GlassCard, PremiumInput, GradientButton } from "@/components/ui/premium";
import { useGetPhotoSuggestions } from "@workspace/api-client-react";
import { ResultsDisplay } from "./ResultsDisplay";
import { Loader2, Image as ImageIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MOODS = ["Happy", "Romantic", "Sad", "Festive", "Travel/Adventure", "Mysterious", "Energetic", "Chill"];

export function PhotoForm() {
  const [caption, setCaption] = useState("");
  const [mood, setMood] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const { toast } = useToast();

  const { mutate, data, isPending } = useGetPhotoSuggestions({
    mutation: {
      onError: (error) => {
        toast({
          title: "Analysis Failed",
          description: "Could not generate suggestions. Please try again.",
          variant: "destructive"
        });
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) {
      toast({ title: "Input Required", description: "Please enter a photo caption or description." });
      return;
    }
    mutate({ data: { caption, mood: mood || undefined, language } });
  };

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      <GlassCard className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-display font-bold flex items-center">
            <ImageIcon className="w-6 h-6 mr-3 text-secondary" />
            Soundtrack for Photos
          </h2>
          <p className="text-muted-foreground mt-2">Describe your photo or paste the caption to get trending audio matches.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Photo Description or Caption</label>
            <PremiumInput 
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="E.g. Sunset at the beach with friends, golden hour vibes..."
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-white/80">Photo Vibe / Mood (Optional)</label>
            <div className="flex flex-wrap gap-2">
              {MOODS.map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMood(mood === m ? "" : m)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    mood === m 
                      ? 'bg-secondary text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]' 
                      : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-end pt-4">
            <div className="space-y-2 w-full sm:w-48">
              <label className="text-sm font-medium text-white/80">Language focus</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="flex h-12 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm text-foreground focus:border-secondary/50 focus:ring-4 focus:ring-secondary/20 backdrop-blur-sm transition-all outline-none"
              >
                <option value="Hindi" className="bg-card">Hindi</option>
                <option value="English" className="bg-card">English</option>
                <option value="Punjabi" className="bg-card">Punjabi</option>
              </select>
            </div>
            
            <GradientButton 
              type="submit" 
              disabled={isPending}
              className="w-full sm:w-auto sm:ml-auto bg-gradient-to-r from-secondary to-accent"
            >
              {isPending ? (
                <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Finding Audio...</>
              ) : (
                "Get Photo Audio"
              )}
            </GradientButton>
          </div>
        </form>
      </GlassCard>

      {data && <ResultsDisplay data={data} />}
    </div>
  );
}
