export interface SongItem {
  title: string;
  artist: string;
  mood: string;
  reason: string;
  youtubeSearch: string;
}

export interface MusicItem {
  title: string;
  genre: string;
  mood: string;
  bpm: string;
  reason: string;
  youtubeSearch: string;
}

export interface SuggestionResponse {
  detectedMood: string;
  detectedTopic: string;
  songs: SongItem[];
  music: MusicItem[];
  relatedTopics: string[];
}

export interface VideoMusicItem {
  title: string;
  genre: string;
  mood: string;
  duration: string;
  bpm: string;
  suitableFor: string;
  youtubeSearch: string;
}

export interface VideoSuggestionResponse {
  detectedMood: string;
  durationCategory: string;
  backgroundMusic: VideoMusicItem[];
  relatedTopics: string[];
}

export interface TrendingItem {
  title: string;
  category: string;
  platform: string;
  description: string;
}

export interface TrendingResponse {
  trendingSongs: TrendingItem[];
  trendingMusic: TrendingItem[];
  trendingTopics: TrendingItem[];
}

const SONGS_DB: Record<string, SongItem[]> = {
  happy: [
    { title: "Badtameez Dil", artist: "Pritam", mood: "energetic", reason: "Perfect for happy, celebratory content", youtubeSearch: "Badtameez Dil Yeh Jawaani Hai Deewani" },
    { title: "Gallan Goodiyaan", artist: "Various", mood: "celebratory", reason: "Great for group fun content", youtubeSearch: "Gallan Goodiyaan Dil Dhadakne Do" },
    { title: "London Thumakda", artist: "Labh Janjua", mood: "fun", reason: "Upbeat Bollywood for joyful moments", youtubeSearch: "London Thumakda Queen Movie" },
    { title: "Kar Gayi Chull", artist: "Fazilpuria", mood: "festive", reason: "Viral fun track for energetic content", youtubeSearch: "Kar Gayi Chull Kapoor Sons" },
    { title: "Balam Pichkari", artist: "Vishal-Shekhar", mood: "playful", reason: "Colorful and fun festival vibe", youtubeSearch: "Balam Pichkari Yeh Jawaani Hai Deewani" },
  ],
  sad: [
    { title: "Tum Hi Ho", artist: "Arijit Singh", mood: "emotional", reason: "Iconic emotional Bollywood track", youtubeSearch: "Tum Hi Ho Aashiqui 2 Arijit Singh" },
    { title: "Ik Vaari Aa", artist: "Arijit Singh", mood: "melancholic", reason: "Deeply moving, perfect for sad content", youtubeSearch: "Ik Vaari Aa Raabta Arijit Singh" },
    { title: "Channa Mereya", artist: "Arijit Singh", mood: "heartbreak", reason: "Classic heartbreak song", youtubeSearch: "Channa Mereya Ae Dil Hai Mushkil" },
    { title: "Khairiyat", artist: "Arijit Singh", mood: "longing", reason: "Gentle longing and missing someone", youtubeSearch: "Khairiyat Chhichhore Sushant Singh" },
    { title: "Kabira", artist: "Arijit Singh", mood: "soulful", reason: "Soulful and introspective", youtubeSearch: "Kabira Yeh Jawaani Hai Deewani Arijit Singh" },
  ],
  romantic: [
    { title: "Tere Bin", artist: "Atif Aslam", mood: "romantic", reason: "Classic romantic Bollywood hit", youtubeSearch: "Tere Bin Wazir Atif Aslam" },
    { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh", mood: "love", reason: "Deep love song perfect for romantic content", youtubeSearch: "Ae Dil Hai Mushkil Arijit Singh" },
    { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", mood: "romantic", reason: "Most used romantic reel song", youtubeSearch: "Raataan Lambiyan Shershaah" },
    { title: "Kesariya", artist: "Arijit Singh", mood: "love", reason: "Beautiful soulful love song", youtubeSearch: "Kesariya Brahmastra Arijit Singh" },
    { title: "Tere Vaaste", artist: "Varun Jain", mood: "sweet", reason: "Trending sweet romantic track 2024", youtubeSearch: "Tere Vaaste Zara Hatke Zara Bachke" },
  ],
  motivational: [
    { title: "Zinda", artist: "Siddharth Mahadevan", mood: "inspiring", reason: "Epic motivational anthem", youtubeSearch: "Zinda Bhaag Milkha Bhaag" },
    { title: "Kar Har Maidaan Fateh", artist: "Sukhwinder Singh", mood: "motivational", reason: "Powerful victory song", youtubeSearch: "Kar Har Maidaan Fateh Sanju" },
    { title: "Apna Time Aayega", artist: "Ranveer Singh", mood: "hustle", reason: "Iconic hustle culture anthem", youtubeSearch: "Apna Time Aayega Gully Boy" },
    { title: "Sultan Title Track", artist: "Sukhwinder Singh", mood: "powerful", reason: "Champion mindset track", youtubeSearch: "Sultan Title Track Salman Khan" },
    { title: "Jai Ho", artist: "A.R. Rahman", mood: "uplifting", reason: "Global uplifting anthem", youtubeSearch: "Jai Ho AR Rahman Slumdog Millionaire" },
  ],
  devotional: [
    { title: "Hanuman Chalisa", artist: "Lata Mangeshkar", mood: "devotional", reason: "Timeless devotional classic", youtubeSearch: "Hanuman Chalisa Lata Mangeshkar" },
    { title: "Om Jai Jagdish", artist: "Traditional", mood: "spiritual", reason: "Universal prayer song", youtubeSearch: "Om Jai Jagdish Hare aarti" },
    { title: "Jai Jai Shiv Shankar", artist: "Kavita Krishnamurthy", mood: "festive devotional", reason: "Energetic devotional track", youtubeSearch: "Jai Jai Shiv Shankar Bollywood" },
    { title: "Achyutam Keshavam", artist: "Various", mood: "peaceful", reason: "Soothing devotional melody", youtubeSearch: "Achyutam Keshavam Krishna song" },
    { title: "Allah Ke Bande", artist: "Kailash Kher", mood: "spiritual", reason: "Universal spiritual message", youtubeSearch: "Allah Ke Bande Kailash Kher" },
  ],
  travel: [
    { title: "Safar", artist: "Javed Ali", mood: "journey", reason: "Perfect for travel montages", youtubeSearch: "Safar Jab Tak Hai Jaan" },
    { title: "Dil Dhadakne Do", artist: "Shankar-Ehsaan-Loy", mood: "adventurous", reason: "Exciting travel adventure feeling", youtubeSearch: "Dil Dhadakne Do title track" },
    { title: "Iktara", artist: "Amitabh Bhattacharya", mood: "wanderlust", reason: "Peaceful journey song", youtubeSearch: "Iktara Wake Up Sid" },
    { title: "Sham", artist: "Arijit Singh", mood: "scenic", reason: "Beautiful sunset/scenic views", youtubeSearch: "Sham Arijit Singh Rockstar" },
    { title: "Tum Se Hi", artist: "Mohit Chauhan", mood: "free spirit", reason: "Indie travel vibe", youtubeSearch: "Tum Se Hi Jab We Met Mohit Chauhan" },
  ],
  default: [
    { title: "Apna Time Aayega", artist: "Ranveer Singh", mood: "energetic", reason: "Versatile energetic anthem", youtubeSearch: "Apna Time Aayega Gully Boy" },
    { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", mood: "romantic", reason: "Trending and widely loved", youtubeSearch: "Raataan Lambiyan Shershaah" },
    { title: "Tum Hi Ho", artist: "Arijit Singh", mood: "emotional", reason: "Most popular Bollywood song", youtubeSearch: "Tum Hi Ho Aashiqui 2" },
    { title: "Kesariya", artist: "Arijit Singh", mood: "love", reason: "Chart-topper all-rounder", youtubeSearch: "Kesariya Brahmastra" },
    { title: "Zinda", artist: "Siddharth Mahadevan", mood: "inspiring", reason: "Motivating for any content", youtubeSearch: "Zinda Bhaag Milkha Bhaag" },
  ],
};

const MUSIC_DB: Record<string, MusicItem[]> = {
  happy: [
    { title: "Happy Upbeat Background", genre: "Pop", mood: "cheerful", bpm: "fast", reason: "Instantly uplifts viewer mood", youtubeSearch: "happy upbeat background music no copyright 2024" },
    { title: "Positive Vibes Instrumental", genre: "Pop", mood: "positive", bpm: "medium", reason: "Non-distracting positive energy", youtubeSearch: "positive vibes instrumental music free" },
    { title: "Summer Fun Beat", genre: "Electronic", mood: "fun", bpm: "fast", reason: "Great for summer and outdoor content", youtubeSearch: "summer fun beat music youtube audio library" },
    { title: "Ukulele Happy", genre: "Acoustic", mood: "cheerful", bpm: "medium", reason: "Light and playful background", youtubeSearch: "ukulele happy background music copyright free" },
  ],
  sad: [
    { title: "Sad Piano Melody", genre: "Classical", mood: "melancholic", bpm: "slow", reason: "Deep emotional piano for sad moments", youtubeSearch: "sad piano melody background music no copyright" },
    { title: "Emotional Cinematic", genre: "Cinematic", mood: "emotional", bpm: "slow", reason: "Cinematic emotional backing", youtubeSearch: "emotional cinematic music youtube audio library" },
    { title: "Gentle Guitar Sad", genre: "Acoustic", mood: "lonely", bpm: "slow", reason: "Soft acoustic for reflective content", youtubeSearch: "gentle sad guitar music no copyright" },
    { title: "Rain Ambience Music", genre: "Ambient", mood: "melancholic", bpm: "slow", reason: "Rainy day mood enhancement", youtubeSearch: "rain ambience background music free" },
  ],
  romantic: [
    { title: "Romantic Guitar", genre: "Acoustic", mood: "romantic", bpm: "slow", reason: "Classic romantic acoustic vibe", youtubeSearch: "romantic acoustic guitar background music no copyright" },
    { title: "Soft Piano Love", genre: "Classical", mood: "love", bpm: "slow", reason: "Elegant love background", youtubeSearch: "soft piano romantic music free" },
    { title: "Evening Jazz", genre: "Jazz", mood: "intimate", bpm: "medium", reason: "Classy intimate mood setter", youtubeSearch: "evening jazz romantic background music" },
    { title: "Dreamy Cinematic", genre: "Cinematic", mood: "dreamy", bpm: "slow", reason: "Fantasy romantic atmosphere", youtubeSearch: "dreamy cinematic music youtube audio library" },
  ],
  motivational: [
    { title: "Epic Motivational", genre: "Cinematic", mood: "powerful", bpm: "fast", reason: "Drives viewer action and inspiration", youtubeSearch: "epic motivational background music no copyright" },
    { title: "Inspiring Orchestral", genre: "Orchestra", mood: "inspiring", bpm: "medium", reason: "Grand cinematic inspiration", youtubeSearch: "inspiring orchestral music youtube audio library" },
    { title: "Hip Hop Beat Motivational", genre: "Hip Hop", mood: "confident", bpm: "fast", reason: "Modern hustle culture beat", youtubeSearch: "motivational hip hop beat free music" },
    { title: "Corporate Success", genre: "Corporate", mood: "ambitious", bpm: "medium", reason: "Professional achievement vibe", youtubeSearch: "corporate success background music no copyright" },
  ],
  devotional: [
    { title: "Flute Devotional", genre: "Indian Classical", mood: "peaceful", bpm: "slow", reason: "Serene spiritual atmosphere", youtubeSearch: "flute devotional background music no copyright" },
    { title: "Tabla Meditation", genre: "Indian Classical", mood: "meditative", bpm: "slow", reason: "Indian classical spiritual backing", youtubeSearch: "tabla meditation music free" },
    { title: "Bhajan Instrumental", genre: "Devotional", mood: "devotional", bpm: "medium", reason: "Traditional bhajan feel without vocals", youtubeSearch: "bhajan instrumental background music" },
    { title: "Sitar Calm", genre: "Indian Classical", mood: "serene", bpm: "slow", reason: "Authentic Indian classical mood", youtubeSearch: "sitar calm background music free" },
  ],
  travel: [
    { title: "Adventure Cinematic", genre: "Cinematic", mood: "adventurous", bpm: "medium", reason: "Epic travel montage feel", youtubeSearch: "adventure cinematic music youtube audio library" },
    { title: "Acoustic Journey", genre: "Acoustic", mood: "wanderlust", bpm: "medium", reason: "Warm travel vlog background", youtubeSearch: "acoustic journey travel music no copyright" },
    { title: "World Music Instrumental", genre: "World", mood: "exotic", bpm: "medium", reason: "Global travel exploration feel", youtubeSearch: "world music instrumental travel free" },
    { title: "Uplifting Travel Beat", genre: "Electronic", mood: "free spirit", bpm: "fast", reason: "Dynamic outdoor adventure feel", youtubeSearch: "uplifting travel background music no copyright" },
  ],
  default: [
    { title: "Lo-Fi Chill Beats", genre: "Lo-Fi", mood: "relaxed", bpm: "slow", reason: "Most popular creator background music", youtubeSearch: "lofi chill beats study music no copyright" },
    { title: "Upbeat Pop Instrumental", genre: "Pop", mood: "upbeat", bpm: "medium", reason: "Clean versatile background", youtubeSearch: "upbeat pop instrumental background music free" },
    { title: "Cinematic Adventure", genre: "Cinematic", mood: "adventurous", bpm: "medium", reason: "Professional cinematic touch", youtubeSearch: "cinematic adventure music youtube audio library" },
    { title: "Acoustic Positive", genre: "Acoustic", mood: "warm", bpm: "medium", reason: "Warm and inviting feel", youtubeSearch: "acoustic positive background music no copyright" },
  ],
};

const VIDEO_MUSIC_DB: Record<string, VideoMusicItem[]> = {
  short: [
    { title: "Quick Intro Beat", genre: "Electronic", mood: "energetic", bpm: "fast", suitableFor: "Intro (0:00-0:10)", duration: "~10 sec", youtubeSearch: "quick energetic intro music no copyright" },
    { title: "Upbeat Reels BGM", genre: "Pop", mood: "upbeat", bpm: "fast", suitableFor: "Main Content", duration: "~45 sec", youtubeSearch: "upbeat background music reels no copyright 2024" },
    { title: "Trending Phonk Beat", genre: "Phonk", mood: "intense", bpm: "fast", suitableFor: "Highlights/Transitions", duration: "~30 sec", youtubeSearch: "trending phonk beat no copyright 2024" },
    { title: "Outro Fade", genre: "Ambient", mood: "calm", bpm: "slow", suitableFor: "Outro (last 5 sec)", duration: "~10 sec", youtubeSearch: "soft outro fade music free" },
  ],
  medium: [
    { title: "Smooth Cinematic Intro", genre: "Cinematic", mood: "calm", bpm: "medium", suitableFor: "Intro (0:00-1:00)", duration: "~1 min", youtubeSearch: "smooth cinematic intro music no copyright" },
    { title: "Lo-Fi Background", genre: "Lo-Fi", mood: "focused", bpm: "slow", suitableFor: "Main Content (1:00-5:00)", duration: "~4 min", youtubeSearch: "lofi background music youtube video no copyright" },
    { title: "Mid Video Build Up", genre: "Electronic", mood: "building", bpm: "medium", suitableFor: "Energy Section (3:00-5:00)", duration: "~2 min", youtubeSearch: "build up background music free" },
    { title: "Chill Vlog Music", genre: "Acoustic", mood: "warm", bpm: "medium", suitableFor: "Vlog Sections", duration: "~3 min", youtubeSearch: "chill vlog background music no copyright" },
    { title: "Smooth Outro", genre: "Ambient", mood: "peaceful", bpm: "slow", suitableFor: "Outro (last 1 min)", duration: "~1 min", youtubeSearch: "smooth outro background music free" },
  ],
  long: [
    { title: "Epic Orchestral Intro", genre: "Orchestra", mood: "grand", bpm: "medium", suitableFor: "Intro (0:00-2:00)", duration: "~2 min", youtubeSearch: "epic orchestral intro music youtube audio library" },
    { title: "Ambient Focus Music", genre: "Ambient", mood: "focused", bpm: "slow", suitableFor: "Informational (2:00-6:00)", duration: "~4 min", youtubeSearch: "ambient focus background music no copyright" },
    { title: "Documentary Style", genre: "Cinematic", mood: "thoughtful", bpm: "slow", suitableFor: "Storytelling (6:00-10:00)", duration: "~4 min", youtubeSearch: "documentary background music youtube audio library" },
    { title: "Mid-Video Energy Boost", genre: "Pop", mood: "upbeat", bpm: "medium", suitableFor: "Energy Section (8:00-11:00)", duration: "~3 min", youtubeSearch: "energy boost background music free" },
    { title: "Acoustic Breather", genre: "Acoustic", mood: "calm", bpm: "slow", suitableFor: "Calm Transition", duration: "~2 min", youtubeSearch: "acoustic calm background music no copyright" },
    { title: "Closing Theme", genre: "Cinematic", mood: "conclusive", bpm: "medium", suitableFor: "Outro (last 2-3 min)", duration: "~2-3 min", youtubeSearch: "closing theme background music free" },
  ],
};

const TRENDING_DATA: TrendingResponse = {
  trendingSongs: [
    { title: "Tere Vaaste", category: "Bollywood", platform: "Instagram/YouTube", description: "Viral romantic trend 2024-25" },
    { title: "Kesariya", category: "Bollywood", platform: "All", description: "Iconic love song still trending" },
    { title: "Raataan Lambiyan", category: "Bollywood", platform: "Instagram/Reels", description: "Most used reels song" },
    { title: "Ek Baar", category: "Punjabi", platform: "YouTube/Instagram", description: "Desi pop trending hit" },
    { title: "Woh Ladki Jo", category: "Indie", platform: "YouTube", description: "Viral indie track 2025" },
    { title: "Sky Force Theme", category: "Bollywood", platform: "YouTube", description: "Patriotic trend 2025" },
  ],
  trendingMusic: [
    { title: "Phonk Drift Beat", category: "Phonk", platform: "Instagram/Reels", description: "Most used reel music trend" },
    { title: "Lo-Fi Bollywood Remix", category: "Lo-Fi", platform: "YouTube", description: "Study and chill trending" },
    { title: "Slowed + Reverb Hits", category: "Ambient", platform: "Instagram", description: "Aesthetic content music trend" },
    { title: "NCS Epic Cinematic", category: "Cinematic", platform: "YouTube", description: "No copyright music trending" },
    { title: "Trap Indian Beat", category: "Hip Hop", platform: "All", description: "Desi trap trend 2025" },
  ],
  trendingTopics: [
    { title: "AI Tools for Creators", category: "Technology", platform: "YouTube/Instagram", description: "How-to AI content trending" },
    { title: "Daily Vlog India", category: "Lifestyle", platform: "YouTube", description: "Everyday life vlog content" },
    { title: "Motivational Short", category: "Motivation", platform: "Instagram/Reels", description: "Short inspiring clips trending" },
    { title: "Food Review Street", category: "Food", platform: "YouTube/Instagram", description: "Street food content viral" },
    { title: "Study With Me", category: "Education", platform: "YouTube", description: "Study along content growing" },
    { title: "Honest Review India", category: "Review", platform: "YouTube", description: "Product reviews in Hindi trending" },
  ],
};

export function detectMood(text: string): string {
  const lower = text.toLowerCase();
  if (/happy|खुश|khushi|celebration|celebrat|party|dance|dhamaal|mast|mazaa|excited|joy|प्रसन्न|खुशी|उत्साह|funny|comedy/.test(lower)) return "happy";
  if (/sad|दुःख|dukh|pain|cry|rona|loneliness|akela|अकेला|दर्द|miss|याद|तन्हा|heartbreak|lonely/.test(lower)) return "sad";
  if (/love|प्यार|pyar|romantic|romance|dil|girlfriend|boyfriend|heart|tere|ishq|mohabbat/.test(lower)) return "romantic";
  if (/motivat|inspire|success|goal|dream|hustle|passion|मेहनत|सफलता|जीत|achieve|winner|grind/.test(lower)) return "motivational";
  if (/god|mandir|puja|devotion|bhakt|temple|prayer|भगवान|राम|कृष्ण|माता|ईश्वर|spiritual|dharm/.test(lower)) return "devotional";
  if (/travel|trip|journey|pahad|beach|explore|yatra|tour|घूमना|सफर|पहाड़|hill|mountain|nature/.test(lower)) return "travel";
  return "default";
}

export function detectTopic(text: string): string {
  const lower = text.toLowerCase();
  if (/food|खाना|recipe|cook|restaurant|biryani|chai|street food/.test(lower)) return "Food & Cooking";
  if (/travel|trip|journey|explore|pahad|beach/.test(lower)) return "Travel & Adventure";
  if (/love|pyar|romance|ishq/.test(lower)) return "Love & Relationships";
  if (/motivat|success|goal|achieve/.test(lower)) return "Motivation & Success";
  if (/tech|gadget|ai|phone|computer/.test(lower)) return "Technology";
  if (/fitness|gym|workout|yoga|exercise/.test(lower)) return "Fitness & Health";
  if (/fashion|style|outfit|clothes/.test(lower)) return "Fashion & Style";
  if (/god|devotion|spiritual|bhakt/.test(lower)) return "Devotion & Spirituality";
  if (/comedy|funny|joke|meme/.test(lower)) return "Comedy & Entertainment";
  if (/business|money|startup|entrepreneur/.test(lower)) return "Business & Finance";
  return "Lifestyle & General";
}

export function getTextSuggestions(content: string, language = "Hindi"): SuggestionResponse {
  const mood = detectMood(content);
  const topic = detectTopic(content);
  const songs = (SONGS_DB[mood] || SONGS_DB.default).map((s) => ({
    ...s,
    reason: s.reason,
  }));
  const music = (MUSIC_DB[mood] || MUSIC_DB.default).map((m) => ({
    ...m,
    reason: m.reason,
  }));
  return {
    detectedMood: mood.charAt(0).toUpperCase() + mood.slice(1),
    detectedTopic: topic,
    songs,
    music,
    relatedTopics: [
      `#${topic.replace(/ & /g, "").replace(/ /g, "")}`,
      "#Bollywood",
      "#IndianCreator",
      "#Trending2025",
      `#${mood}Vibes`,
      "#ContentCreator",
    ],
  };
}

export function getPhotoSuggestions(caption: string, mood?: string, language = "Hindi"): SuggestionResponse {
  const detectedMood = mood
    ? (["happy", "sad", "romantic", "motivational", "devotional", "travel"].includes(mood.toLowerCase()) ? mood.toLowerCase() : detectMood(caption))
    : detectMood(caption);
  const topic = detectTopic(caption);
  const songs = (SONGS_DB[detectedMood] || SONGS_DB.default).map((s) => ({
    ...s,
    reason: `Great for ${detectedMood} photo/reel post`,
  }));
  const music = (MUSIC_DB[detectedMood] || MUSIC_DB.default).map((m) => ({
    ...m,
    reason: "Perfect Instagram/reels background music",
  }));
  return {
    detectedMood: detectedMood.charAt(0).toUpperCase() + detectedMood.slice(1),
    detectedTopic: topic,
    songs,
    music,
    relatedTopics: ["#PhotoOfTheDay", `#${detectedMood}Vibes`, "#IndianBlogger", "#InstaReels", "#Trending2025"],
  };
}

export function getVideoSuggestions(topic: string, durationMinutes: number, language = "Hindi"): VideoSuggestionResponse {
  let durationKey = "short";
  let durationCategory = "Short (1-3 min) - Reels/Shorts";
  if (durationMinutes <= 3) {
    durationKey = "short";
    durationCategory = "Short (1-3 min) — Reels / YouTube Shorts";
  } else if (durationMinutes <= 7) {
    durationKey = "medium";
    durationCategory = `Medium (${durationMinutes} min) — YouTube Video / Vlog`;
  } else {
    durationKey = "long";
    durationCategory = `Long (${durationMinutes} min) — Full YouTube Video`;
  }
  const mood = detectMood(topic);
  const backgroundMusic = VIDEO_MUSIC_DB[durationKey];
  return {
    detectedMood: mood.charAt(0).toUpperCase() + mood.slice(1),
    durationCategory,
    backgroundMusic,
    relatedTopics: ["#YouTubeIndia", "#ContentCreator", "#VideoEditing", `#${topic.split(" ")[0] || "Vlog"}`, "#IndianYoutuber"],
  };
}

export function getTrending(topicFilter?: string): TrendingResponse {
  if (!topicFilter) return TRENDING_DATA;
  const q = topicFilter.toLowerCase();
  const filter = (arr: TrendingItem[]) =>
    arr.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    );
  const filtered = {
    trendingSongs: filter(TRENDING_DATA.trendingSongs),
    trendingMusic: filter(TRENDING_DATA.trendingMusic),
    trendingTopics: filter(TRENDING_DATA.trendingTopics),
  };
  return {
    trendingSongs: filtered.trendingSongs.length > 0 ? filtered.trendingSongs : TRENDING_DATA.trendingSongs,
    trendingMusic: filtered.trendingMusic.length > 0 ? filtered.trendingMusic : TRENDING_DATA.trendingMusic,
    trendingTopics: filtered.trendingTopics.length > 0 ? filtered.trendingTopics : TRENDING_DATA.trendingTopics,
  };
}
