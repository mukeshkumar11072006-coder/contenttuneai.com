import { useState } from "react";
import { GlassCard, PremiumTextarea, GradientButton } from "@/components/ui/premium";
import { ResultsDisplay } from "./ResultsDisplay";
import { Type } from "lucide-react";
import { getTextSuggestions, type SuggestionResponse } from "@/lib/suggestions";

export function TextForm() {
  const [content, setContent] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [data, setData] = useState<SuggestionResponse | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setError("कृपया कुछ text डालें / Please enter some content.");
      return;
    }
    setError("");
    const result = getTextSuggestions(content, language);
    setData(result);
  };

  return (
    <div className="space-y-8 w-full max-w-4xl mx-auto">
      <GlassCard className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-display font-bold flex items-center">
            <Type className="w-6 h-6 mr-3 text-primary" />
            Text Content के लिए Music खोजें
          </h2>
          <p className="text-muted-foreground mt-2">अपना blog post, script, caption या कोई भी text paste करें। Songs और Music अलग-अलग मिलेंगे।</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80">आपका Content (Hindi / English / Hinglish)</label>
            <PremiumTextarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="यहाँ अपना content paste करें... E.g. आज का दिन बहुत खास था, हम सब मिलकर celebrate कर रहे थे..."
              className="h-40"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="space-y-2 w-full sm:w-48">
              <label className="text-sm font-medium text-white/80">Language Focus</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="flex h-12 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm text-foreground focus:border-primary/50 focus:ring-4 focus:ring-primary/20 backdrop-blur-sm transition-all outline-none"
              >
                <option value="Hindi" className="bg-card">हिंदी (Hindi)</option>
                <option value="English" className="bg-card">English</option>
                <option value="Mixed" className="bg-card">Hinglish (Mixed)</option>
              </select>
            </div>

            <GradientButton type="submit" className="w-full sm:w-auto sm:ml-auto">
              Music सुझाएं ✨
            </GradientButton>
          </div>
        </form>
      </GlassCard>

      {data && <ResultsDisplay data={data} />}
    </div>
  );
}
