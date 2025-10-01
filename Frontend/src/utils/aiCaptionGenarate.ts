// const adjectives = [
//     'Beautiful', 'Stunning', 'Breathtaking', 'Peaceful', 'Incredible',
//     'Magical', 'Serene', 'Vibrant', 'Cozy', 'Dreamy', 'Epic', 'Golden', 'Unreal'
//   ];
  
//   const nouns = [
//     'moment', 'view', 'scene', 'sunrise', 'sunset', 'memory',
//     'adventure', 'escape', 'journey', 'experience', 'day', 'morning', 'evening'
//   ];
  
//   const verbs = [
//     'capturing', 'witnessing', 'exploring', 'embracing', 'enjoying',
//     'soaking in', 'living', 'appreciating', 'celebrating', 'admiring'
//   ];
  
//   const places = [
//     'the mountains', 'a quiet beach', 'the city skyline', 'a golden forest',
//     'the open fields', 'a starlit night', 'a vibrant street', 'the calm lake',
//     'the snowy hills', 'a peaceful meadow'
//   ];
  
//   const timePhrases = [
//     'this morning', 'last night', 'yesterday', 'at sunset', 'at dawn',
//     'this evening', 'a few hours ago', 'just now'
//   ];
  
//   const moods = [
//     'feeling grateful', 'in awe of this beauty', 'completely relaxed',
//     'full of excitement', 'lost in the moment', 'living my best life',
//     'feeling inspired', 'making memories', 'chasing dreams'
//   ];
  
//   const emojis = ['📸', '✨', '🌅', '🌄', '🌟', '🌊', '🏞️', '🌇', '🎉', '🗺️', '💫', '❤️'];
  
//   const hashtags = [
//     '#instagood', '#photooftheday', '#nature', '#travelgram', '#wanderlust',
//     '#bestoftheday', '#explore', '#love', '#adventure', '#sunset', '#memories', '#mood'
//   ];
  
//   function getRandomItem(array: string[]): string {
//     return array[Math.floor(Math.random() * array.length)];
//   }
  
//   export function generateAICaption(): string {
//     const adjective = getRandomItem(adjectives);
//     const noun = getRandomItem(nouns);
//     const verb = getRandomItem(verbs);
//     const place = getRandomItem(places);
//     const time = getRandomItem(timePhrases);
//     const mood = getRandomItem(moods);
//     const emoji = getRandomItem(emojis);
  
//     // Sentence templates for variety
//     const sentences = [
//       `${adjective} ${noun} ${time} while ${verb} ${place}. ${emoji}`,
//       `Just ${verb} ${place} – what a ${adjective} ${noun}! ${emoji}`,
//       `${mood} ${time}. ${adjective} ${noun}. ${emoji}`,
//       `When you find yourself ${verb} ${place}, it's pure magic. ${emoji}`,
//       `Nothing like ${adjective} ${noun} at ${place}. ${emoji} ${mood}`,
//       `${adjective} vibes ${time}. ${mood} ${emoji}`,
//       `Living for moments like this – ${verb} ${place}. ${emoji}`
//     ];
  
//     const caption = getRandomItem(sentences);
  
//     // Add hashtags
//     const hashtagCount = Math.floor(Math.random() * 3) + 3; // 3 to 5 hashtags
//     const selectedHashtags = hashtags
//       .sort(() => 0.5 - Math.random())
//       .slice(0, hashtagCount)
//       .join(' ');
  
//     return `${caption}\n\n${selectedHashtags}`;
//   }
const adjectives = [
    'Beautiful', 'Stunning', 'Breathtaking', 'Peaceful', 'Incredible',
    'Magical', 'Serene', 'Vibrant', 'Cozy', 'Dreamy', 'Epic', 'Golden', 'Unreal'
];

const nouns = [
    'moment', 'view', 'scene', 'sunrise', 'sunset', 'memory',
    'adventure', 'escape', 'journey', 'experience', 'day', 'morning', 'evening'
];

const verbs = [
    'capturing', 'witnessing', 'exploring', 'embracing', 'enjoying',
    'soaking in', 'living', 'appreciating', 'celebrating', 'admiring'
];

const places = [
    'the mountains', 'a quiet beach', 'the city skyline', 'a golden forest',
    'the open fields', 'a starlit night', 'a vibrant street', 'the calm lake',
    'the snowy hills', 'a peaceful meadow'
];

const timePhrases = [
    'this morning', 'last night', 'yesterday', 'at sunset', 'at dawn',
    'this evening', 'a few hours ago', 'just now'
];

const moods = [
    'feeling grateful', 'in awe of this beauty', 'completely relaxed',
    'full of excitement', 'lost in the moment', 'living my best life',
    'feeling inspired', 'making memories', 'chasing dreams'
];

const emojis = ['📸', '✨', '🌅', '🌄', '🌟', '🌊', '🏞️', '🌇', '🎉', '🗺️', '💫', '❤️'];

const hashtags = [
    '#instagood', '#photooftheday', '#nature', '#travelgram', '#wanderlust',
    '#bestoftheday', '#explore', '#love', '#adventure', '#sunset', '#memories', '#mood'
];

function getRandomItem(array: string[]): string {
    return array[Math.floor(Math.random() * array.length)];
}

// Function to simulate delay
function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function generateAICaption(): Promise<string> {
    const adjective = getRandomItem(adjectives);
    const noun = getRandomItem(nouns);
    const verb = getRandomItem(verbs);
    const place = getRandomItem(places);
    const time = getRandomItem(timePhrases);
    const mood = getRandomItem(moods);
    const emoji = getRandomItem(emojis);

    // Sentence templates for variety
    const sentences = [
      `${adjective} ${noun} ${time} while ${verb} ${place}. ${emoji}`,
      `Just ${verb} ${place} – what a ${adjective} ${noun}! ${emoji}`,
      `${mood} ${time}. ${adjective} ${noun}. ${emoji}`,
      `When you find yourself ${verb} ${place}, it's pure magic. ${emoji}`,
      `Nothing like ${adjective} ${noun} at ${place}. ${emoji} ${mood}`,
      `${adjective} vibes ${time}. ${mood} ${emoji}`,
      `Living for moments like this – ${verb} ${place}. ${emoji}`
    ];

    // Introduce a delay before generating the caption
    await delay(1500); // Delay for 1.5 seconds (adjust as needed)

    const caption = getRandomItem(sentences);

    // Add hashtags
    const hashtagCount = Math.floor(Math.random() * 3) + 3; // 3 to 5 hashtags
    const selectedHashtags = hashtags
      .sort(() => 0.5 - Math.random())
      .slice(0, hashtagCount)
      .join(' ');

    return `${caption}\n\n${selectedHashtags}`;
}
