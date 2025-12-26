import React, { useState, useEffect, useRef } from 'react';
import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';
import { indianStates, getDistrictsByState } from '../utils/indianStatesDistricts';
import { t, getLanguage } from '../i18n';

const StateDistrictSelector = ({ 
  state, 
  district, 
  onStateChange, 
  onDistrictChange, 
  required = false,
  fullWidth = true 
}) => {
  const [districts, setDistricts] = useState([]);
  const previousStateRef = useRef('');
  const currentLang = getLanguage();

  const resolveStateCode = (value) => {
    if (!value) return '';
    const trimmed = value.toString().trim();
    const byCode = indianStates.find((stateItem) => stateItem.code.toLowerCase() === trimmed.toLowerCase());
    if (byCode) return byCode.code;
    const byName = indianStates.find((stateItem) => stateItem.name.toLowerCase() === trimmed.toLowerCase());
    if (byName) return byName.code;
    const byNameHi = indianStates.find((stateItem) => stateItem.nameHi === trimmed);
    if (byNameHi) return byNameHi.code;
    return '';
  };

  const stateCode = resolveStateCode(state);

  useEffect(() => {
    if (stateCode) {
      const stateDistricts = getDistrictsByState(stateCode);
      setDistricts(stateDistricts);
    } else {
      setDistricts([]);
    }
    if (previousStateRef.current && previousStateRef.current !== stateCode && onDistrictChange) {
      onDistrictChange('');
    }
    previousStateRef.current = stateCode;
  }, [stateCode, onDistrictChange]);

  const getStateLabel = (stateItem) => {
    return currentLang === 'hi' ? stateItem.nameHi : stateItem.name;
  };

  const getDistrictLabel = (districtItem) => {
    return currentLang === 'hi' ? districtItem.nameHi : districtItem.name;
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      <FormControl fullWidth={fullWidth} required={required} sx={{ minWidth: 200 }}>
        <InputLabel>{t('auth.state')}</InputLabel>
        <Select
          value={stateCode || ''}
          label={t('auth.state')}
          onChange={(e) => onStateChange(e.target.value)}
        >
          {indianStates.map((stateItem) => (
            <MenuItem key={stateItem.code} value={stateItem.code}>
              {getStateLabel(stateItem)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {districts.length > 0 ? (
        <FormControl 
          fullWidth={fullWidth} 
          required={required && !!state}
          disabled={!state || districts.length === 0}
          sx={{ minWidth: 200 }}
        >
          <InputLabel>{t('auth.district')}</InputLabel>
          <Select
            value={district || ''}
            label={t('auth.district')}
            onChange={(e) => onDistrictChange(e.target.value)}
          >
            {districts.map((districtItem, index) => (
              <MenuItem key={index} value={districtItem.name}>
                {getDistrictLabel(districtItem)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ) : (
        // Fallback to manual entry when district list is unavailable for the selected state
        <FormControl fullWidth={fullWidth} required={required} sx={{ minWidth: 200 }}>
          <InputLabel shrink>{t('auth.district')}</InputLabel>
          <Box sx={{ pt: 2 }}>
            <input
              type="text"
              placeholder={t('auth.district')}
              value={district || ''}
              onChange={(e) => onDistrictChange(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '4px',
                border: '1px solid rgba(0,0,0,0.23)',
                fontSize: '16px'
              }}
            />
          </Box>
        </FormControl>
      )}
    </Box>
  );
};

export default StateDistrictSelector;

