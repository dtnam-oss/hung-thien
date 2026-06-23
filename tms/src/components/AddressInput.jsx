import { useEffect, useRef, useState } from 'react';

export default function AddressInput({ value, onChange, placeholder = 'Nhập địa chỉ...' }) {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!window.google?.maps?.places || fallback) return;

    try {
      autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
        componentRestrictions: { country: 'vn' },
        fields: ['formatted_address', 'geometry'],
        types: ['geocode', 'establishment'],
      });

      autocompleteRef.current.addListener('place_changed', () => {
        const place = autocompleteRef.current.getPlace();
        if (place?.formatted_address) {
          onChange(place.formatted_address);
        }
      });
    } catch (e) {
      setFallback(true);
    }

    return () => {
      if (autocompleteRef.current) {
        window.google?.maps?.event?.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [fallback]);

  return (
    <input
      ref={inputRef}
      className="form-control"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete="off"
    />
  );
}
