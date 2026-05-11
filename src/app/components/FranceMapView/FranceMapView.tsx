import { useState } from 'react';
import { Thermometer, Wind, Cloud, Droplets, Calendar, BarChart3, Sliders, X } from 'lucide-react';
import styles from './FranceMapView.module.css';

type DataType = 'temperature' | 'pollution' | 'wind' | 'rain';
type View = 'prediction' | 'graphics';

interface FranceMapViewProps {
  onCitySelect: (city: string, view?: View) => void;
}

const CITIES_COORDS = [
  { name: 'Paris', x: 48, y: 35, temp: 16, pollution: 45, wind: 12, rain: 35 },
  { name: 'Marseille', x: 52, y: 75, temp: 22, pollution: 38, wind: 18, rain: 15 },
  { name: 'Lyon', x: 56, y: 50, temp: 18, pollution: 42, wind: 10, rain: 30 },
  { name: 'Toulouse', x: 32, y: 72, temp: 20, pollution: 35, wind: 14, rain: 25 },
  { name: 'Nice', x: 68, y: 73, temp: 24, pollution: 32, wind: 15, rain: 12 },
  { name: 'Nantes', x: 22, y: 40, temp: 15, pollution: 28, wind: 20, rain: 42 },
  { name: 'Strasbourg', x: 78, y: 32, temp: 14, pollution: 40, wind: 11, rain: 38 },
  { name: 'Bordeaux', x: 24, y: 58, temp: 19, pollution: 30, wind: 16, rain: 32 },
  { name: 'Lille', x: 45, y: 15, temp: 13, pollution: 48, wind: 22, rain: 40 },
  { name: 'Rennes', x: 18, y: 33, temp: 14, pollution: 25, wind: 19, rain: 45 },
];

const getHistoricalData = (city: string, date: string) => {
  const hash = (city + date).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const baseCity = CITIES_COORDS.find(c => c.name === city);
  
  if (!baseCity) return { temp: 15, pollution: 40, wind: 15, rain: 30 };
  
  const dateObj = new Date(date);
  const month = dateObj.getMonth();
  const seasonalTempAdjust = Math.sin((month / 12) * Math.PI * 2) * 8;
  
  return {
    temp: Math.round(baseCity.temp + seasonalTempAdjust + (hash % 5) - 2),
    pollution: Math.round(baseCity.pollution + (hash % 20) - 10),
    wind: Math.round(baseCity.wind + (hash % 8) - 4),
    rain: Math.round(baseCity.rain + (hash % 30) - 15),
  };
};

const getColorForValue = (value: number, type: DataType): string => {
  switch (type) {
    case 'temperature':
      if (value > 20) return '#ef4444';
      if (value > 15) return '#f97316';
      return '#3b82f6';
    case 'pollution':
      if (value > 40) return '#dc2626';
      if (value > 30) return '#f59e0b';
      return '#10b981';
    case 'wind':
      if (value > 18) return '#7c3aed';
      if (value > 12) return '#8b5cf6';
      return '#a78bfa';
    case 'rain':
      if (value > 35) return '#1e40af';
      if (value > 25) return '#3b82f6';
      return '#60a5fa';
  }
};

const getLabel = (type: DataType): string => {
  switch (type) {
    case 'temperature': return 'Température';
    case 'pollution': return 'Pollution';
    case 'wind': return 'Vent';
    case 'rain': return 'Précipitations';
  }
};

const getUnit = (type: DataType): string => {
  switch (type) {
    case 'temperature': return '°C';
    case 'pollution': return 'μg/m³';
    case 'wind': return 'km/h';
    case 'rain': return '%';
  }
};

export function FranceMapView({ onCitySelect }: FranceMapViewProps) {
  const [selectedData, setSelectedData] = useState<DataType>('temperature');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [clickedCity, setClickedCity] = useState<string | null>(null);

  const citiesWithHistoricalData = CITIES_COORDS.map(city => ({
    ...city,
    historical: getHistoricalData(city.name, selectedDate),
  }));

  const handleCityClick = (cityName: string) => {
    setClickedCity(cityName);
  };

  const handleNavigate = (view: View) => {
    if (clickedCity) {
      onCitySelect(clickedCity, view);
      setClickedCity(null);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>Carte Interactive de France</h2>
        
        <div className={styles.dateSelector}>
          <Calendar className={styles.calendarIcon} />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className={styles.dateInput}
          />
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button
          onClick={() => setSelectedData('temperature')}
          className={`${styles.dataButton} ${selectedData === 'temperature' ? `${styles.active} ${styles.temperatureButton}` : ''}`}
        >
          <Thermometer className={styles.buttonIcon} />
          Température
        </button>
        <button
          onClick={() => setSelectedData('pollution')}
          className={`${styles.dataButton} ${selectedData === 'pollution' ? `${styles.active} ${styles.pollutionButton}` : ''}`}
        >
          <Cloud className={styles.buttonIcon} />
          Pollution
        </button>
        <button
          onClick={() => setSelectedData('wind')}
          className={`${styles.dataButton} ${selectedData === 'wind' ? `${styles.active} ${styles.windButton}` : ''}`}
        >
          <Wind className={styles.buttonIcon} />
          Vent
        </button>
        <button
          onClick={() => setSelectedData('rain')}
          className={`${styles.dataButton} ${selectedData === 'rain' ? `${styles.active} ${styles.rainButton}` : ''}`}
        >
          <Droplets className={styles.buttonIcon} />
          Précipitations
        </button>
      </div>

      <div className={styles.mapContainer}>
        <div className={styles.svgWrapper}>
          <svg viewBox="0 0 100 100" className={styles.svg}>
            <path
              d="M 45 10 L 55 15 L 70 20 L 80 25 L 85 35 L 80 45 L 85 55 L 75 70 L 65 80 L 55 85 L 40 85 L 30 80 L 20 70 L 15 60 L 12 50 L 15 40 L 20 30 L 30 20 L 40 15 Z"
              fill="#e0e7ff"
              stroke="#6366f1"
              strokeWidth="1"
            />
            
            {citiesWithHistoricalData.map((city) => {
              const value = city.historical[selectedData];
              const color = getColorForValue(value, selectedData);
              
              return (
                <g key={city.name}>
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r="4"
                    fill={color}
                    stroke="white"
                    strokeWidth="1"
                    className={styles.cityMarker}
                    onClick={() => handleCityClick(city.name)}
                  />
                  <text
                    x={city.x}
                    y={city.y - 6}
                    textAnchor="middle"
                    className={styles.cityName}
                  >
                    {city.name}
                  </text>
                  <text
                    x={city.x}
                    y={city.y + 10}
                    textAnchor="middle"
                    className={styles.cityValue}
                    fill={color}
                  >
                    {value}{getUnit(selectedData)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {clickedCity && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>{clickedCity}</h3>
                <button onClick={() => setClickedCity(null)} className={styles.closeButton}>
                  <X className={styles.closeIcon} />
                </button>
              </div>

              <p className={styles.modalDescription}>
                Que souhaitez-vous consulter pour <span className={styles.cityHighlight}>{clickedCity}</span> ?
              </p>

              <div className={styles.modalButtons}>
                <button onClick={() => handleNavigate('prediction')} className={`${styles.modalButton} ${styles.predictionButton}`}>
                  <div className={styles.modalButtonContent}>
                    <Sliders className={styles.modalButtonIcon} />
                    <div className={styles.modalButtonText}>
                      <span className={styles.modalButtonTitle}>Prédictions Interactives</span>
                      <p className={`${styles.modalButtonSubtitle} ${styles.predictionSubtitle}`}>Ajustez les paramètres en temps réel</p>
                    </div>
                  </div>
                  <span className={styles.modalButtonArrow}>→</span>
                </button>

                <button onClick={() => handleNavigate('graphics')} className={`${styles.modalButton} ${styles.graphicsButton}`}>
                  <div className={styles.modalButtonContent}>
                    <BarChart3 className={styles.modalButtonIcon} />
                    <div className={styles.modalButtonText}>
                      <span className={styles.modalButtonTitle}>Graphiques Historiques</span>
                      <p className={`${styles.modalButtonSubtitle} ${styles.graphicsSubtitle}`}>Analysez l'historique météo</p>
                    </div>
                  </div>
                  <span className={styles.modalButtonArrow}>→</span>
                </button>
              </div>

              <button onClick={() => setClickedCity(null)} className={styles.cancelButton}>
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={styles.citiesGrid}>
        {citiesWithHistoricalData.map((city) => {
          const value = city.historical[selectedData];
          const color = getColorForValue(value, selectedData);
          
          return (
            <div
              key={city.name}
              className={styles.cityCard}
              style={{ borderColor: color }}
              onClick={() => handleCityClick(city.name)}
            >
              <div className={styles.cityCardHeader}>
                <span className={styles.cityCardName}>{city.name}</span>
                <span className={styles.cityCardValue} style={{ backgroundColor: color }}>
                  {value}{getUnit(selectedData)}
                </span>
              </div>
              <div className={styles.cityCardLabel}>
                {getLabel(selectedData)}
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.legend}>
        <h3 className={styles.legendTitle}>Légende</h3>
        <div className={styles.legendGrid}>
          {selectedData === 'temperature' && (
            <>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#3b82f6' }}></div>
                <span className={styles.legendLabel}>Frais (&lt; 15°C)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#f97316' }}></div>
                <span className={styles.legendLabel}>Modéré (15-20°C)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#ef4444' }}></div>
                <span className={styles.legendLabel}>Chaud (&gt; 20°C)</span>
              </div>
            </>
          )}
          {selectedData === 'pollution' && (
            <>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#10b981' }}></div>
                <span className={styles.legendLabel}>Bonne (&lt; 30 μg/m³)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#f59e0b' }}></div>
                <span className={styles.legendLabel}>Moyenne (30-40 μg/m³)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#dc2626' }}></div>
                <span className={styles.legendLabel}>Élevée (&gt; 40 μg/m³)</span>
              </div>
            </>
          )}
          {selectedData === 'wind' && (
            <>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#a78bfa' }}></div>
                <span className={styles.legendLabel}>Faible (&lt; 12 km/h)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#8b5cf6' }}></div>
                <span className={styles.legendLabel}>Modéré (12-18 km/h)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#7c3aed' }}></div>
                <span className={styles.legendLabel}>Fort (&gt; 18 km/h)</span>
              </div>
            </>
          )}
          {selectedData === 'rain' && (
            <>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#60a5fa' }}></div>
                <span className={styles.legendLabel}>Faible (&lt; 25%)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#3b82f6' }}></div>
                <span className={styles.legendLabel}>Moyen (25-35%)</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendColor} style={{ backgroundColor: '#1e40af' }}></div>
                <span className={styles.legendLabel}>Élevé (&gt; 35%)</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className={styles.tip}>
        <p className={styles.tipText}>
          💡 <span className={styles.tipHighlight}>Astuce :</span> Cliquez sur une ville pour accéder rapidement aux prédictions ou graphiques historiques de cette ville.
        </p>
      </div>
    </div>
  );
}
