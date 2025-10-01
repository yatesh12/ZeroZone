import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Song } from '../../../SampleData/MusicPlayerData';

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  playlist: Song[];
  position: number;
  duration: number;
  sound: Audio.Sound | null;
  favoriteSongs: string[];
}

type PlayerAction =
  | { type: 'SET_SONG'; payload: Song }
  | { type: 'SET_PLAYLIST'; payload: Song[] }
  | { type: 'SET_PLAYING'; payload: boolean }
  | { type: 'SET_POSITION'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'SET_SOUND'; payload: Audio.Sound }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'SET_FAVORITE_SONGS'; payload: string[] };

const initialState: PlayerState = {
  currentSong: null,
  isPlaying: false,
  playlist: [],
  position: 0,
  duration: 0,
  sound: null,
  favoriteSongs: [],
};

const PlayerContext = createContext<{
  state: PlayerState;
  dispatch: React.Dispatch<PlayerAction>;
  playNext: () => Promise<void>;
  playPrevious: () => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekTo: (position: number) => Promise<void>;
  toggleFavorite: (songId: string) => Promise<void>;
} | null>(null);

function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case 'SET_SONG':
      return { ...state, currentSong: action.payload };
    case 'SET_PLAYLIST':
      return { ...state, playlist: action.payload };
    case 'SET_PLAYING':
      return { ...state, isPlaying: action.payload };
    case 'SET_POSITION':
      return { ...state, position: action.payload };
    case 'SET_DURATION':
      return { ...state, duration: action.payload };
    case 'SET_SOUND':
      return { ...state, sound: action.payload };
    case 'TOGGLE_FAVORITE':
      const newFavoriteSongs = state.favoriteSongs.includes(action.payload)
        ? state.favoriteSongs.filter(id => id !== action.payload)
        : [...state.favoriteSongs, action.payload];
      return { ...state, favoriteSongs: newFavoriteSongs };
    case 'SET_FAVORITE_SONGS':
      return { ...state, favoriteSongs: action.payload };
    default:
      return state;
  }
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(playerReducer, initialState);

  useEffect(() => {
    loadFavoriteSongs();
    return () => {
      if (state.sound) {
        state.sound.unloadAsync();
      }
    };
  }, []);

  const loadFavoriteSongs = async () => {
    try {
      const favorites = await AsyncStorage.getItem('favoriteSongs');
      if (favorites) {
        dispatch({ type: 'SET_FAVORITE_SONGS', payload: JSON.parse(favorites) });
      }
    } catch (error) {
      console.error('Error loading favorite songs:', error);
    }
  };

  const playNext = async () => {
    if (!state.currentSong || !state.playlist.length) return;
    const currentIndex = state.playlist.findIndex(song => song.id === state.currentSong?.id);
    const nextIndex = (currentIndex + 1) % state.playlist.length;
    const nextSong = state.playlist[nextIndex];
    dispatch({ type: 'SET_SONG', payload: nextSong });
    await loadAndPlayAudio(nextSong);
  };

  const playPrevious = async () => {
    if (!state.currentSong || !state.playlist.length) return;
    const currentIndex = state.playlist.findIndex(song => song.id === state.currentSong?.id);
    const previousIndex = (currentIndex - 1 + state.playlist.length) % state.playlist.length;
    const previousSong = state.playlist[previousIndex];
    dispatch({ type: 'SET_SONG', payload: previousSong });
    await loadAndPlayAudio(previousSong);
  };

  const togglePlayPause = async () => {
    if (state.sound) {
      if (state.isPlaying) {
        await state.sound.pauseAsync();
      } else {
        await state.sound.playAsync();
      }
      dispatch({ type: 'SET_PLAYING', payload: !state.isPlaying });
    }
  };

  const seekTo = async (position: number) => {
    if (state.sound) {
      await state.sound.setPositionAsync(position * 1000);
    }
  };

  const toggleFavorite = async (songId: string) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: songId });
    try {
      await AsyncStorage.setItem('favoriteSongs', JSON.stringify(state.favoriteSongs));
    } catch (error) {
      console.error('Error saving favorite songs:', error);
    }
  };

  const loadAndPlayAudio = async (song: Song) => {
    if (state.sound) {
      await state.sound.unloadAsync();
    }
    const { sound } = await Audio.Sound.createAsync(
      song.audioSource,
      { shouldPlay: true },
      onPlaybackStatusUpdate
    );
    dispatch({ type: 'SET_SOUND', payload: sound });
    dispatch({ type: 'SET_PLAYING', payload: true });
  };

  const onPlaybackStatusUpdate = (status: Audio.PlaybackStatus) => {
    if (status.isLoaded) {
      dispatch({ type: 'SET_POSITION', payload: status.positionMillis / 1000 });
      dispatch({ type: 'SET_DURATION', payload: status.durationMillis ? status.durationMillis / 1000 : 0 });
    }
  };

  return (
    <PlayerContext.Provider
      value={{
        state,
        dispatch,
        playNext,
        playPrevious,
        togglePlayPause,
        seekTo,
        toggleFavorite,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};

