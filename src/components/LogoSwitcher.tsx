import { useState } from 'react';
import { Eye, Type } from 'lucide-react';

export interface AccessibilitySettings {
  highContrast: boolean;
  dyslexiaFont: boolean;
  fontSize: 'normal' | 'lg' | 'xl';
}

interface LogoSwitcherProps {
  accessibilitySettings: AccessibilitySettings;
  onUpdateAccessibility: (settings: AccessibilitySettings) => void;
}

export const LogoSwitcher = ({ accessibilitySettings, onUpdateAccessibility }: LogoSwitcherProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return <div style={{ position: 'relative' }}>
    <button className="preview-control-button" onClick={() => setIsOpen((open) => !open)} title="Accessibility settings" aria-expanded={isOpen}>
      <Eye size={16} aria-hidden="true" /><span>Accessibility</span>
    </button>
    {isOpen ? <div className="preview-control-panel">
      <div className="preview-control-heading"><h4>Accessibility preview</h4><button onClick={() => setIsOpen(false)} aria-label="Close accessibility settings">&times;</button></div>
      <label><input type="checkbox" checked={accessibilitySettings.highContrast} onChange={(event) => onUpdateAccessibility({ ...accessibilitySettings, highContrast: event.target.checked })} /> High contrast mode</label>
      <label><input type="checkbox" checked={accessibilitySettings.dyslexiaFont} onChange={(event) => onUpdateAccessibility({ ...accessibilitySettings, dyslexiaFont: event.target.checked })} /> Dyslexia-friendly font</label>
      <div className="font-controls"><Type size={15} aria-hidden="true" /><span>Text size</span>{(['normal', 'lg', 'xl'] as const).map((size) => <button key={size} onClick={() => onUpdateAccessibility({ ...accessibilitySettings, fontSize: size })} aria-pressed={accessibilitySettings.fontSize === size}>{size === 'normal' ? 'A' : size === 'lg' ? 'A+' : 'A++'}</button>)}</div>
    </div> : null}
  </div>;
};
