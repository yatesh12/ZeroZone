// import React, { createContext, useContext, useState, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export type ThemeContextType = {
//   primaryColor: string;
//   isDarkMode: boolean;
//   setPrimaryColor: (color: string) => void;
//   toggleDarkMode: () => void;
// };

// const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// export const PRIMARY_COLORS = ['#00067a', '#9f006f', '#28A745', '#6F42C1', '#FD7E14'];

// export const ThemeProvider: React.FC = ({ children }) => {
//   const [primaryColor, setPrimaryColor] = useState<string>('blue');
//   const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

//   useEffect(() => {
//     loadTheme();
//   }, []);

//   const loadTheme = async () => {
//     try {
//       const savedPrimaryColor = await AsyncStorage.getItem('primaryColor');
//       const savedDarkMode = await AsyncStorage.getItem('isDarkMode');
      
//       if (savedPrimaryColor) setPrimaryColor(savedPrimaryColor);
//       if (savedDarkMode) setIsDarkMode(JSON.parse(savedDarkMode));
//     } catch (error) {
//       console.error('Error loading theme:', error);
//     }
//   };

//   const saveTheme = async () => {
//     try {
//       await AsyncStorage.setItem('primaryColor', primaryColor);
//       await AsyncStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
//     } catch (error) {
//       console.error('Error saving theme:', error);
//     }
//   };

//   const setPrimaryColorAndSave = (color: string) => {
//     setPrimaryColor(color);
//     saveTheme();
//   };

//   const toggleDarkMode = () => {
//     setIsDarkMode(prev => !prev);
//     saveTheme();
//   };

//   return (
//     <ThemeContext.Provider 
//       value={{ 
//         primaryColor, 
//         isDarkMode, 
//         setPrimaryColor: setPrimaryColorAndSave, 
//         toggleDarkMode 
//       }}
//     >
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (context === undefined) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };

import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Appearance } from 'react-native'; // Optional: system theme detection

export type ThemeContextType = {
  primaryColor: string;
  isDarkMode: boolean;
  setPrimaryColor: (color: string) => void;
  toggleDarkMode: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const PRIMARY_COLORS = ['#00067a', '#9f006f', '#28A745', '#6F42C1', '#FD7E14'];

// Optional: detect system theme
// const defaultDarkMode = Appearance.getColorScheme() === 'dark';

export const ThemeProvider: React.FC = ({ children }) => {
  const [primaryColor, setPrimaryColor] = useState<string>('blue');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default to dark mode

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedPrimaryColor = await AsyncStorage.getItem('primaryColor');
      const savedDarkMode = await AsyncStorage.getItem('isDarkMode');

      if (savedPrimaryColor) setPrimaryColor(savedPrimaryColor);
      if (savedDarkMode !== null) setIsDarkMode(JSON.parse(savedDarkMode)); // Only override if explicitly saved
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  };

  const saveTheme = async (color?: string, darkMode?: boolean) => {
    try {
      if (color !== undefined) {
        await AsyncStorage.setItem('primaryColor', color);
      }
      if (darkMode !== undefined) {
        await AsyncStorage.setItem('isDarkMode', JSON.stringify(darkMode));
      }
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const setPrimaryColorAndSave = (color: string) => {
    setPrimaryColor(color);
    saveTheme(color, undefined);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      saveTheme(undefined, newMode);
      return newMode;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        primaryColor,
        isDarkMode,
        setPrimaryColor: setPrimaryColorAndSave,
        toggleDarkMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};