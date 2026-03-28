import { Router, type IRouter } from "express";
import {
  GetTextSuggestionsBody,
  GetPhotoSuggestionsBody,
  GetVideoSuggestionsBody,
  GetTrendingQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const SONGS_DB: Record<string, { title: string; artist: string; mood: string; youtubeSearch: string }[]> = {
  happy: [
    { title: "Badtameez Dil", artist: "Pritam", mood: "energetic", youtubeSearch: "Badtameez Dil Yeh Jawaani Hai Deewani" },
    { title: "Gallan Goodiyaan", artist: "Various", mood: "celebratory", youtubeSearch: "Gallan Goodiyaan Dil Dhadakne Do" },
    { title: "London Thumakda", artist: "Labh Janjua", mood: "fun", youtubeSearch: "London Thumakda Queen Movie" },
    { title: "Kar Gayi Chull", artist: "Fazilpuria", mood: "festive", youtubeSearch: "Kar Gayi Chull Kapoor Sons" },
  ],
  sad: [
    { title: "Tum Hi Ho", artist: "Arijit Singh", mood: "emotional", youtubeSearch: "Tum Hi Ho Aashiqui 2 Arijit Singh" },
    { title: "Ik Vaari Aa", artist: "Arijit Singh", mood: "melancholic", youtubeSearch: "Ik Vaari Aa Raabta Arijit Singh" },
    { title: "Channa Mereya", artist: "Arijit Singh", mood: "heartbreak", youtubeSearch: "Channa Mereya Ae Dil Hai Mushkil" },
    { title: "Khairiyat", artist: "Arijit Singh", mood: "longing", youtubeSearch: "Khairiyat Chhichhore Sushant Singh" },
  ],
  romantic: [
    { title: "Tere Bin", artist: "Atif Aslam", mood: "romantic", youtubeSearch: "Tere Bin Wazir Atif Aslam" },
    { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh", mood: "love", youtubeSearch: "Ae Dil Hai Mushkil Arijit Singh" },
    { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", mood: "romantic", youtubeSearch: "Raataan Lambiyan Shershaah" },
    { title: "Kesariya", artist: "Arijit Singh", mood: "love", youtubeSearch: "Kesariya Brahmastra Arijit Singh" },
  ],
  motivational: [
    { title: "Zinda", artist: "Siddharth Mahadevan", mood: "inspiring", youtubeSearch: "Zinda Bhaag Milkha Bhaag" },
    { title: "Kar Har Maidaan Fateh", artist: "Sukhwinder Singh", mood: "motivational", youtubeSearch: "Kar Har Maidaan Fateh Sanju" },
    { title: "Jai Ho", artist: "A.R. Rahman", mood: "uplifting", youtubeSearch: "Jai Ho AR Rahman Slumdog Millionaire" },
    { title: "Sultan Title Track", artist: "Sukhwinder Singh", mood: "powerful", youtubeSearch: "Sultan Title Track Salman Khan" },
  ],
  devotional: [
    { title: "Jai Ho", artist: "A.R. Rahman", mood: "spiritual", youtubeSearch: "Jai Ho AR Rahman" },
    { title: "Mann Ka Radio", artist: "Shankar Mahadevan", mood: "devotional", youtubeSearch: "devotional bhajan 2024" },
    { title: "Om Jai Jagdish", artist: "Traditional", mood: "devotional", youtubeSearch: "Om Jai Jagdish Hare aarti" },
    { title: "Hanuman Chalisa", artist: "Lata Mangeshkar", mood: "spiritual", youtubeSearch: "Hanuman Chalisa Lata Mangeshkar" },
  ],
  travel: [
    { title: "Sham", artist: "Arijit Singh", mood: "adventurous", youtubeSearch: "Sham Arijit Singh Rockstar" },
    { title: "Safar", artist: "Javed Ali", mood: "journey", youtubeSearch: "Safar Jab Tak Hai Jaan" },
    { title: "Dil Dhadakne Do", artist: "Shankar-Ehsaan-Loy", mood: "adventurous", youtubeSearch: "Dil Dhadakne Do title track" },
    { title: "Iktara", artist: "Amitabh Bhattacharya", mood: "wanderlust", youtubeSearch: "Iktara Wake Up Sid" },
  ],
  default: [
    { title: "Apna Time Aayega", artist: "Ranveer Singh", mood: "energetic", youtubeSearch: "Apna Time Aayega Gully Boy" },
    { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", mood: "romantic", youtubeSearch: "Raataan Lambiyan Shershaah" },
    { title: "Tum Hi Ho", artist: "Arijit Singh", mood: "emotional", youtubeSearch: "Tum Hi Ho Aashiqui 2" },
    { title: "Kesariya", artist: "Arijit Singh", mood: "love", youtubeSearch: "Kesariya Brahmastra" },
    { title: "Zinda", artist: "Siddharth Mahadevan", mood: "inspiring", youtubeSearch: "Zinda Bhaag Milkha Bhaag" },
  ],
};

const MUSIC_DB: Record<string, { title: string; genre: string; mood: string; bpm: string; youtubeSearch: string }[]> = {
  happy: [
    { title: "Happy Upbeat Background", genre: "Pop", mood: "cheerful", bpm: "fast", youtubeSearch: "happy upbeat background music no copyright" },
    { title: "Positive Vibes Instrumental", genre: "Pop", mood: "positive", bpm: "medium", youtubeSearch: "positive vibes instrumental music free" },
    { title: "Summer Fun Beat", genre: "Electronic", mood: "fun", bpm: "fast", youtubeSearch: "summer fun beat music youtube audio library" },
    { title: "Ukulele Happy", genre: "Acoustic", mood: "cheerful", bpm: "medium", youtubeSearch: "ukulele happy background music copyright free" },
  ],
  sad: [
    { title: "Sad Piano Melody", genre: "Classical", mood: "melancholic", bpm: "slow", youtubeSearch: "sad piano melody background music no copyright" },
    { title: "Emotional Cinematic", genre: "Cinematic", mood: "emotional", bpm: "slow", youtubeSearch: "emotional cinematic music youtube audio library" },
    { title: "Gentle Guitar Sad", genre: "Acoustic", mood: "lonely", bpm: "slow", youtubeSearch: "gentle sad guitar music no copyright" },
    { title: "Rain Ambience Music", genre: "Ambient", mood: "melancholic", bpm: "slow", youtubeSearch: "rain ambience background music free" },
  ],
  romantic: [
    { title: "Romantic Guitar", genre: "Acoustic", mood: "romantic", bpm: "slow", youtubeSearch: "romantic acoustic guitar background music no copyright" },
    { title: "Soft Piano Love", genre: "Classical", mood: "love", bpm: "slow", youtubeSearch: "soft piano romantic music free" },
    { title: "Evening Jazz", genre: "Jazz", mood: "intimate", bpm: "medium", youtubeSearch: "evening jazz romantic background music" },
    { title: "Dreamy Cinematic", genre: "Cinematic", mood: "dreamy", bpm: "slow", youtubeSearch: "dreamy cinematic music youtube audio library" },
  ],
  motivational: [
    { title: "Epic Motivational", genre: "Cinematic", mood: "powerful", bpm: "fast", youtubeSearch: "epic motivational background music no copyright" },
    { title: "Inspiring Orchestral", genre: "Orchestra", mood: "inspiring", bpm: "medium", youtubeSearch: "inspiring orchestral music youtube audio library" },
    { title: "Hip Hop Beat Motivational", genre: "Hip Hop", mood: "confident", bpm: "fast", youtubeSearch: "motivational hip hop beat free music" },
    { title: "Corporate Success", genre: "Corporate", mood: "ambitious", bpm: "medium", youtubeSearch: "corporate success background music no copyright" },
  ],
  default: [
    { title: "Lo-Fi Chill Beats", genre: "Lo-Fi", mood: "relaxed", bpm: "slow", youtubeSearch: "lofi chill beats study music no copyright" },
    { title: "Upbeat Pop Instrumental", genre: "Pop", mood: "upbeat", bpm: "medium", youtubeSearch: "upbeat pop instrumental background music free" },
    { title: "Cinematic Adventure", genre: "Cinematic", mood: "adventurous", bpm: "medium", youtubeSearch: "cinematic adventure music youtube audio library" },
    { title: "Acoustic Positive", genre: "Acoustic", mood: "warm", bpm: "medium", youtubeSearch: "acoustic positive background music no copyright" },
  ],
};

const VIDEO_MUSIC_DB: Record<string, { title: string; genre: string; mood: string; bpm: string; suitableFor: string; youtubeSearch: string }[]> = {
  short: [
    { title: "Quick Intro Beat", genre: "Electronic", mood: "energetic", bpm: "fast", suitableFor: "intro", youtubeSearch: "quick energetic intro music no copyright" },
    { title: "Upbeat Transitions", genre: "Pop", mood: "upbeat", bpm: "fast", suitableFor: "main content", youtubeSearch: "upbeat background music reels no copyright" },
    { title: "Outro Fade", genre: "Ambient", mood: "calm", bpm: "slow", suitableFor: "outro", youtubeSearch: "soft outro fade music free" },
    { title: "Trending Phonk Beat", genre: "Phonk", mood: "intense", bpm: "fast", suitableFor: "highlights", youtubeSearch: "trending phonk beat no copyright 2024" },
  ],
  medium: [
    { title: "Smooth Intro Cinematic", genre: "Cinematic", mood: "calm", bpm: "medium", suitableFor: "intro (0-1 min)", youtubeSearch: "smooth cinematic intro music no copyright" },
    { title: "Lo-Fi Background", genre: "Lo-Fi", mood: "focused", bpm: "slow", suitableFor: "main content", youtubeSearch: "lofi background music youtube video no copyright" },
    { title: "Mid Video Build Up", genre: "Electronic", mood: "building", bpm: "medium", suitableFor: "middle section", youtubeSearch: "build up background music free" },
    { title: "Chill Vlog Music", genre: "Acoustic", mood: "warm", bpm: "medium", suitableFor: "vlog sections", youtubeSearch: "chill vlog background music no copyright" },
    { title: "Smooth Outro", genre: "Ambient", mood: "peaceful", bpm: "slow", suitableFor: "outro (last 1 min)", youtubeSearch: "smooth outro background music free" },
  ],
  long: [
    { title: "Epic Intro Orchestral", genre: "Orchestra", mood: "grand", bpm: "medium", suitableFor: "intro (0-2 min)", youtubeSearch: "epic orchestral intro music youtube audio library" },
    { title: "Ambient Focus Music", genre: "Ambient", mood: "focused", bpm: "slow", suitableFor: "informational sections", youtubeSearch: "ambient focus background music no copyright" },
    { title: "Documentary Style", genre: "Cinematic", mood: "thoughtful", bpm: "slow", suitableFor: "storytelling parts", youtubeSearch: "documentary background music youtube audio library" },
    { title: "Mid-Video Energy Boost", genre: "Pop", mood: "upbeat", bpm: "medium", suitableFor: "energy sections", youtubeSearch: "energy boost background music free" },
    { title: "Acoustic Breather", genre: "Acoustic", mood: "calm", bpm: "slow", suitableFor: "calm/transition", youtubeSearch: "acoustic calm background music no copyright" },
    { title: "Closing Theme", genre: "Cinematic", mood: "conclusive", bpm: "medium", suitableFor: "outro (last 2 min)", youtubeSearch: "closing theme background music free" },
  ],
};

const TRENDING_DATA = {
  songs: [
    { title: "Tere Vaaste", category: "Bollywood", platform: "Instagram/YouTube", description: "Viral romantic trend 2024-25" },
    { title: "Kesariya", category: "Bollywood", platform: "All", description: "Iconic love song still trending" },
    { title: "Raataan Lambiyan", category: "Bollywood", platform: "Instagram/Reels", description: "Most used reels song" },
    { title: "Ek Baar", category: "Punjabi", platform: "YouTube/Instagram", description: "Desi pop trending hit" },
    { title: "Woh Ladki Jo", category: "Indie", platform: "YouTube", description: "Viral indie track 2025" },
    { title: "Sky Force Theme", category: "Bollywood", platform: "YouTube", description: "Patriotic trend 2025" },
  ],
  music: [
    { title: "Phonk Drift Beat", category: "Phonk", platform: "Instagram/Reels", description: "Most used reel music trend" },
    { title: "Lo-Fi Bollywood Remix", category: "Lo-Fi", platform: "YouTube", description: "Study and chill trending" },
    { title: "Slowed + Reverb Hits", category: "Ambient", platform: "Instagram", description: "Aesthetic content music trend" },
    { title: "NCS Epic Cinematic", category: "Cinematic", platform: "YouTube", description: "No copyright music trending" },
    { title: "Trap Indian Beat", category: "Hip Hop", platform: "All", description: "Desi trap trend 2025" },
  ],
  topics: [
    { title: "AI Tools for Creators", category: "Technology", platform: "YouTube/Instagram", description: "How-to AI content trending" },
    { title: "Daily Vlog India", category: "Lifestyle", platform: "YouTube", description: "Everyday life vlog content" },
    { title: "Motivational Short", category: "Motivation", platform: "Instagram/Reels", description: "Short inspiring clips trending" },
    { title: "Food Review Street", category: "Food", platform: "YouTube/Instagram", description: "Street food content viral" },
    { title: "Study With Me", category: "Education", platform: "YouTube", description: "Study along content growing" },
    { title: "Honest Review India", category: "Review", platform: "YouTube", description: "Product reviews in Hindi" },
  ],
};

function detectMood(text: string): string {
  const lower = text.toLowerCase();
  if (/happy|खुश|khushi|celebration|celebrat|party|dance|dhamaal|mast|mazaa|excited|joy|प्रसन्न|खुशी|उत्साह/.test(lower)) return "happy";
  if (/sad|दुःख|dukh|pain|cry|rona|loneliness|akela|अकेला|दर्द|miss|याद|तन्हा/.test(lower)) return "sad";
  if (/love|प्यार|pyar|romantic|romance|dil|dost|तुम|मेरे|girlfriend|boyfriend|heart/.test(lower)) return "romantic";
  if (/motivat|inspire|success|goal|dream|hustle|passion|मेहनत|सफलता|जीत|achieve|winner/.test(lower)) return "motivational";
  if (/god|mandir|puja|devotion|bhakt|temple|prayer|भगवान|राम|कृष्ण|माता|ईश्वर/.test(lower)) return "devotional";
  if (/travel|trip|journey|pahad|beach|explore|yatra|tour|घूमना|सफर|पहाड़/.test(lower)) return "travel";
  return "default";
}

function detectTopic(text: string): string {
  const lower = text.toLowerCase();
  if (/food|khana|recipe|cook|restaurant/.test(lower)) return "Food & Cooking";
  if (/travel|trip|journey|explore/.test(lower)) return "Travel & Adventure";
  if (/love|pyar|romance/.test(lower)) return "Love & Relationships";
  if (/motivat|success|goal/.test(lower)) return "Motivation & Success";
  if (/tech|gadget|ai|phone/.test(lower)) return "Technology";
  if (/fitness|gym|workout|yoga/.test(lower)) return "Fitness & Health";
  if (/fashion|style|outfit/.test(lower)) return "Fashion & Style";
  if (/god|devotion|spiritual/.test(lower)) return "Devotion & Spirituality";
  return "Lifestyle & General";
}

router.post("/text", async (req, res) => {
  const parsed = GetTextSuggestionsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { content } = parsed.data;
  const mood = detectMood(content);
  const topic = detectTopic(content);

  const songs = (SONGS_DB[mood] || SONGS_DB.default).map((s) => ({
    ...s,
    reason: `Perfect for ${mood} ${topic.toLowerCase()} content`,
  }));
  const music = (MUSIC_DB[mood] || MUSIC_DB.default).map((m) => ({
    ...m,
    reason: `Sets ${mood} tone for ${topic.toLowerCase()}`,
  }));

  res.json({
    detectedMood: mood.charAt(0).toUpperCase() + mood.slice(1),
    detectedTopic: topic,
    songs,
    music,
    relatedTopics: [`#${topic.replace(/ & /g, "").replace(/ /g, "")}`, `#Bollywood`, `#IndianCreator`, `#Trending2025`, `#${mood}Vibes`],
  });
});

router.post("/photo", async (req, res) => {
  const parsed = GetPhotoSuggestionsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { caption, mood: userMood } = parsed.data;
  const mood = userMood ? userMood.toLowerCase().replace(/\s+/g, "") : detectMood(caption);
  const validMood = ["happy", "sad", "romantic", "motivational", "devotional", "travel"].includes(mood) ? mood : detectMood(caption);
  const topic = detectTopic(caption);

  const songs = (SONGS_DB[validMood] || SONGS_DB.default).map((s) => ({
    ...s,
    reason: `Great for ${validMood} photo post`,
  }));
  const music = (MUSIC_DB[validMood] || MUSIC_DB.default).map((m) => ({
    ...m,
    reason: `Perfect Instagram/reel background`,
  }));

  res.json({
    detectedMood: validMood.charAt(0).toUpperCase() + validMood.slice(1),
    detectedTopic: topic,
    songs,
    music,
    relatedTopics: [`#PhotoOfTheDay`, `#${validMood}Vibes`, `#IndianBlogger`, `#InstaReels`, `#Trending`],
  });
});

router.post("/video", async (req, res) => {
  const parsed = GetVideoSuggestionsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { topic, durationMinutes } = parsed.data;

  let durationKey = "short";
  let durationCategory = "Short (1-3 min) - Reels/Shorts";
  if (durationMinutes <= 3) {
    durationKey = "short";
    durationCategory = "Short (1-3 min) - Reels/Shorts";
  } else if (durationMinutes <= 7) {
    durationKey = "medium";
    durationCategory = "Medium (4-7 min) - YouTube Video";
  } else {
    durationKey = "long";
    durationCategory = `Long (${durationMinutes} min) - Full YouTube Video`;
  }

  const mood = detectMood(topic);
  const backgroundMusic = VIDEO_MUSIC_DB[durationKey].map((m) => ({
    ...m,
    duration: `~${Math.ceil(durationMinutes / VIDEO_MUSIC_DB[durationKey].length)} min`,
  }));

  res.json({
    detectedMood: mood.charAt(0).toUpperCase() + mood.slice(1),
    durationCategory,
    backgroundMusic,
    relatedTopics: [`#YouTubeIndia`, `#ContentCreator`, `#VideoEditing`, `#${topic.split(" ")[0]}`, `#IndianYoutuber`],
  });
});

router.get("/trending", async (req, res) => {
  const parsed = GetTrendingQueryParams.safeParse(req.query);
  const topic = parsed.success ? parsed.data.topic?.toLowerCase() : undefined;

  let songs = TRENDING_DATA.songs;
  let music = TRENDING_DATA.music;
  let topics = TRENDING_DATA.topics;

  if (topic) {
    const filter = (arr: typeof songs) =>
      arr.filter((i) => i.title.toLowerCase().includes(topic) || i.category.toLowerCase().includes(topic) || i.description.toLowerCase().includes(topic));
    const filtered = {
      songs: filter(songs),
      music: filter(music),
      topics: filter(topics),
    };
    songs = filtered.songs.length > 0 ? filtered.songs : songs;
    music = filtered.music.length > 0 ? filtered.music : music;
    topics = filtered.topics.length > 0 ? filtered.topics : topics;
  }

  res.json({
    trendingSongs: songs,
    trendingMusic: music,
    trendingTopics: topics,
  });
});

export default router;
