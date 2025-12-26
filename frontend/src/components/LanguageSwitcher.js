import React, { useState, useEffect } from 'react';
import { Select, MenuItem, FormControl, InputLabel, Box, Chip } from '@mui/material';
import { Language } from '@mui/icons-material';
import { setLanguage, getLanguage, onLanguageChange, t } from '../i18n';

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া' }
];

const LanguageSwitcher = () => {
  const [currentLang, setCurrentLang] = useState(getLanguage());

  useEffect(() => {
    // Subscribe to language changes
    const unsubscribe = onLanguageChange((lang) => {
      setCurrentLang(lang);
    });
    return unsubscribe;
  }, []);

  const handleChange = (event) => {
    const newLang = event.target.value;
    setLanguage(newLang);
    setCurrentLang(newLang);
    // Force re-render by updating state (no page reload needed)
  };

  const currentLanguage = languages.find(lang => lang.code === currentLang) || languages[0];

  return (
    <FormControl 
      size="small" 
      sx={{ 
        minWidth: { xs: 120, sm: 160 },
        '& .MuiOutlinedInput-root': {
          bgcolor: 'rgba(255, 255, 255, 0.1)',
          '&:hover': {
            bgcolor: 'rgba(255, 255, 255, 0.15)',
          },
          '&.Mui-focused': {
            bgcolor: 'rgba(255, 255, 255, 0.2)',
          }
        },
        '& .MuiInputLabel-root': {
          color: 'inherit',
        },
        '& .MuiSelect-select': {
          color: 'inherit',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }
      }}
    >
      <InputLabel id="language-select-label" sx={{ color: 'inherit' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Language sx={{ fontSize: 18 }} />
          {t('common.language')}
        </Box>
      </InputLabel>
      <Select
        labelId="language-select-label"
        value={currentLang}
        label={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Language sx={{ fontSize: 18 }} />
            {t('common.language')}
          </Box>
        }
        onChange={handleChange}
        sx={{ color: 'inherit' }}
      >
        {languages.map((lang) => (
          <MenuItem key={lang.code} value={lang.code}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <span style={{ fontSize: '1rem', fontWeight: lang.code === currentLang ? 600 : 400 }}>
                  {lang.native}
                </span>
                {(lang.code === 'en' || lang.code === 'hi') && (
                  <Chip 
                    label={lang.code === 'en' ? 'EN' : 'HI'} 
                    size="small" 
                    color="primary"
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                )}
              </Box>
              <span style={{ fontSize: '0.85rem', color: '#666', marginLeft: '8px' }}>
                {lang.name}
              </span>
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default LanguageSwitcher;

