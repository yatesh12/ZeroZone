import { ImageSourcePropType } from "react-native";

export interface Song {
  id: string;
  title: string;
  artist: string;
  genre?: string;
  artwork: ImageSourcePropType | { uri: string };
  audioSource: string | number;
  duration: number;
}

// Sample songs with local audio sources
export const sampleSongs: Song[] = [
  {
    id: "1",
    title: "Dusk Till Dawn",
    artist: "Zayn Malik",
    genre: "Pop",
    artwork: {
      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg3mu-mAzw0zrSnrr-3ajZbDJrMRSi8bLpFfWQ_LjKiOitrJedaHIlT_C1wR9BOuZl0IE&usqp=CAU",
    },
    audioSource: require("../../android/assets/Audio/music1.mp3"),
    duration: 239,
  },
  {
    id: "2",
    title: "Nakhrewali",
    artist: "Prashant Nakti",
    genre: "Rock",
    artwork: {
      uri: "https://i.kfs.io/artist/global/55300118,0v1/fit/500x500.jpg",
    },
    audioSource: require("../../android/assets/Audio/music3.mp3"),
    duration: 220,
  },
  {
    id: "3",
    title: "Last Hurrah",
    artist: "Bebe Rexha",
    genre: "Pop",
    artwork: {
      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeKY7PRdCURKx9M80PgRAFQ-10XeCksp8IJA&s",
    },
    audioSource: require("../../android/assets/Audio/music2.mp3"),
    duration: 198,
  },
  {
    id: "4",
    title: "Savera",
    artist: "Iqlipse Nova",
    genre: "Electronic",
    artwork: {
      uri: "https://i.scdn.co/image/ab67616d0000b273985e11d74b2a28294db75c8b",
    },
    audioSource: require("../../android/assets/Audio/Savera.mp3"),
    duration: 197,
  },
];

// New Releases (audioSource can be updated as needed)
export const newReleases: Song[] = [
  {
    id: "n1",
    title: "Going Home",
    artist: "Luna Alvarez",
    genre: "R&B",
    artwork: {
      uri: "https://preview.redd.it/chhava-movie-posters-all-the-poster-quality-looks-amazing-v0-7hu3xsqg93ee1.jpg?width=600&format=pjpg&auto=webp&s=b833c4dd653f167b3edb765b06a283b9f34c42bf",
    },
    audioSource: require("../../android/assets/Audio/music2.mp3"), 
    duration: 210,
  },
  {
    id: "n2",
    title: "Photograph",
    artist: "Diane Johnson",
    genre: "Pop",
    artwork: {
      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeOAybofCsoTJPvzi1ex1xNTTiA-_WepaHNQ&s",
    },
    audioSource: require("../../android/assets/Audio/music2.mp3"), 
    duration: 195,
  },
  {
    id: "n3",
    title: "I Ain't Gotchu Anymore",
    artist: "Lil Squeezyman",
    genre: "Rock",
    artwork: {
      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWcDcC_txqI64YM9wkzrfAd8TQYRYqfGQxcg&s",
    },
    audioSource: require("../../android/assets/Audio/music2.mp3"), 
    duration: 230,
  },
];

// Featured Songs (audioSource can be updated as needed)
export const featuredSongs: Song[] = [
  {
    id: "f1",
    title: "You Got It",
    artist: "Donny Bonny",
    genre: "Pop",
    artwork: {
      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQoWauIGZ9Fn4A3eVxvVhjhk6pBuG-1uRPpw&s",
    },
    audioSource: require("../../android/assets/Audio/music2.mp3"), 
    duration: 205,
  },
  {
    id: "f2",
    title: "Losin Control",
    artist: "Don Ardon",
    genre: "Hip Hop",
    artwork: {
      uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs14xS1vOu2MqkYTMpsnqMn8DGnLOjGAqn4w&s",
    },
    audioSource: require("../../android/assets/Audio/music2.mp3"), 
    duration: 220,
  },
];
