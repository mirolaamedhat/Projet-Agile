import { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import styles from './CitySelection.module.css';

const FRENCH_CITIES = [
  'Paris',
  'Marseille',
  'Lyon',
  'Toulouse',
  'Nice',
  'Nantes',
  'Strasbourg',
  'Montpellier',
  'Bordeaux',
  'Lille',
  'Rennes',
  'Reims',
];

interface CitySelectionProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export function CitySelection({ selectedCity, onCityChange }: CitySelectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredCities = FRENCH_CITIES.filter(city =>
    city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectCity = (city: string) => {
    onCityChange(city);
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <MapPin className={styles.mapIcon} />
        <div className={styles.inputWrapper}>
          <div className={styles.inputContainer}>
            <Search className={styles.searchIcon} />
            <input
              type="text"
              value={searchTerm || selectedCity}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              placeholder="Rechercher une ville..."
              className={styles.input}
            />
          </div>
          
          {isOpen && (
            <>
              <div 
                className={styles.overlay}
                onClick={() => setIsOpen(false)}
              />
              <div className={styles.dropdown}>
                {filteredCities.length > 0 ? (
                  filteredCities.map((city) => (
                    <button
                      key={city}
                      onClick={() => handleSelectCity(city)}
                      className={`${styles.cityButton} ${city === selectedCity ? styles.selected : ''}`}
                    >
                      {city}
                    </button>
                  ))
                ) : (
                  <div className={styles.noResults}>
                    Aucune ville trouvée
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
