import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { theme } from '../theme/theme';
interface RadioButtonProps {
  label: string;
  value: string;
  selectedValue: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
const RadioButtons = ({ label, value, selectedValue, onChange }: RadioButtonProps) => {
  const isSelected = selectedValue === value;
  const [isHovered, setIsHovered] = useState(false);

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    backgroundColor: isSelected 
      ? theme.colors.blue50 
      : (isHovered ? theme.colors.gray50 : theme.colors.white),
  };

  const radioCircleStyle = {
    width: '1.25rem',
    height: '1.25rem',
    borderRadius: '50%',
    border: `2px solid ${isSelected ? theme.colors.blue600 : theme.colors.gray300}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  const innerDotStyle = {
    width: '0.625rem',
    height: '0.625rem',
    borderRadius: '50%',
    backgroundColor: theme.colors.blue600,
    display: isSelected ? 'block' : 'none',
  };

  const labelStyle = {
    fontWeight: 500,
    color: isSelected ? theme.colors.gray900 : theme.colors.gray700,
  };

  return (
    <label 
      style={containerStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        type="radio"
        name="userType"
        value={value}
        checked={isSelected}
        onChange={(e) => onChange(e)}
        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
      />
      <div style={radioCircleStyle}>
        <div style={innerDotStyle} />
      </div>
      <span style={labelStyle}>{label}</span>
    </label>
  );
};

RadioButtons.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  selectedValue: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
export default RadioButtons;