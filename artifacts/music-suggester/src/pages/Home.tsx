import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Type, Image as ImageIcon, Video, Flame } from "lucide-react";
import { TextForm } from "@/components/views/TextForm";
import { PhotoForm } from "@/components/views/PhotoForm";
import { VideoForm } from "@/components/views/VideoForm";
import { TrendingView } from "@/components/views/TrendingView";
import { cn } from "@/lib/utils";

const TABS = [
  { id: 'text', label: 'Text Content', icon: Type, color: 'text-primary', activeColor: 'bg-primary/20' },
  { id: 'photo', label: 'Photo/Reels', icon: ImageIcon, color: 'text-secondary', activeColor: 'bg-secondary/20' },
  { id: 'video', label: 'Long Videos', icon: Video, color: 'text-accent', activeColor: 'bg-accent/20' },
  { id: 'trending', label: 'Trending', icon: Flame, color: 'text-orange-500', activeColor: 'bg-orange-500/20' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  return (
    <div className="min-h-screen w-full pb-24 overflow-x-hidden">
      {/* Hero Section with AI Generated Background */}
      <div className="relative w-full pt-20 pb-32 mb-12 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Vibrant audio waves background" 
            className="w-full h-full object-cover opacity-30 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>
        
        <div className="relative z-10 px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.img 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            src={`${import.meta.env.BASE_URL}images/logo-icon.png`} 
            alt="SonicSuggest Logo" 
            className="w-24 h-24 mb-6 drop-shadow-[0_0_25px_rgba(168,85,247,0.5)]"
          />
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-6"
          >
            Find the Perfect <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Soundtrack</span> for your Content.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            AI-powered music and song suggestions tailored perfectly to your text, photos, and long-form videos. Stop searching, start creating.
          </motion.p>
        </div>
      </div>

      {/* Main App Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        
        {/* Custom Segmented Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-2 rounded-2xl inline-flex flex-wrap items-center justify-center gap-2 max-w-full">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative px-6 py-3 rounded-xl font-medium text-sm transition-colors flex items-center outline-none",
                    isActive ? "text-white" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-tab"
                      className={cn("absolute inset-0 rounded-xl", tab.activeColor)}
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center">
                    <Icon className={cn("w-4 h-4 mr-2", isActive ? tab.color : "")} />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'text' && <TextForm />}
              {activeTab === 'photo' && <PhotoForm />}
              {activeTab === 'video' && <VideoForm />}
              {activeTab === 'trending' && <TrendingView />}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
