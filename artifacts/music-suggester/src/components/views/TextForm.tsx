import { useState } from "react";
import { GlassCard, PremiumTextarea, GradientButton } from "@/components/ui/premium";
import { useGetTextSuggestions } from "@workspace/api-client-react";
import { ResultsDisplay } from "./ResultsDisplay";
import { Loader2, Type } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function TextForm() {
  const [content, setContent] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const { toast } = useToast();

  const { mutate, data, isPending } = useGetTextSuggestions({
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
    if (!content.trim()) {
      toast({ title: "Input Required", description: "Please enter some text to analyze." });
      return;
    }
    mutate({ data: { content, language } });
  };

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      <GlassCard className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-display font-bold flex items-center">
            <Type className="w-6 h-6 mr-3 text-primary" />
            Analyze Text Content
          </h2>
          <p className="text-muted-foreground mt-2">Paste your blog post, script, or story. We'll find the perfect soundtrack.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">Your Content</label>
            <PremiumTextarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="E.g. The journey of a thousand miles begins with a single step. Today, I'm embarking on..."
              className="h-40"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="space-y-2 w-full sm:w-48">
              <label className="text-sm font-medium text-white/80">Language focus</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="flex h-12 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm text-foreground focus:border-primary/50 focus:ring-4 focus:ring-primary/20 backdrop-blur-sm transition-all outline-none"
              >
                <option value="Hindi" className="bg-card">Hindi</option>
                <option value="English" className="bg-card">English</option>
                <option value="Mixed" className="bg-card">Mixed (Hinglish)</option>
              </select>
            </div>
            
            <GradientButton 
              type="submit" 
              disabled={isPending}
              className="w-full sm:w-auto sm:ml-auto"
            >
              {isPending ? (
                <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</>
              ) : (
                "Discover Music"
              )}
            </GradientButton>
          </div>
        </form>
      </GlassCard>

      {data && <ResultsDisplay data={data} />}
    </div>
  );
}
