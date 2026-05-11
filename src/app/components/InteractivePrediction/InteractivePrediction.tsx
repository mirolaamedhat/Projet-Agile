import { useState, useMemo } from 'react';
import { Cloud, Wind, Droplets, Gauge, Car, Factory, TrendingDown, TrendingUp, Info, AlertTriangle } from 'lucide-react';
import styles from './InteractivePrediction.module.css';

interface InteractivePredictionProps {
  city: string;
}

interface FactorLevels {
  pollution: number;
  traficRoutier: number;
  industrialActivity: number;
  vegetation: number;
}

const calculateImpact = (factors: FactorLevels) => {
  const baseTemp = 18;
  const baseRain = 30;
  const baseWind = 15;
  const baseAirQuality = 70;

  const pollutionImpact = (factors.pollution - 50) * 0.1;
  const trafficImpact = (factors.traficRoutier - 50) * 0.08;
  const industrialImpact = (factors.industrialActivity - 50) * 0.12;
  const vegetationImpact = (factors.vegetation - 50) * -0.06;

  const tempChange = pollutionImpact + trafficImpact + industrialImpact + vegetationImpact;
  const airQualityChange = -(factors.pollution - 50) * 0.5 - (factors.traficRoutier - 50) * 0.3 - (factors.industrialActivity - 50) * 0.4 + (factors.vegetation - 50) * 0.4;
  const rainChange = (factors.pollution - 50) * 0.2 + (factors.vegetation - 50) * 0.15;
  const windChange = (factors.traficRoutier - 50) * 0.05 + (factors.industrialActivity - 50) * 0.06;

  return {
    temperature: Math.round((baseTemp + tempChange) * 10) / 10,
    rain: Math.max(0, Math.min(100, Math.round(baseRain + rainChange))),
    wind: Math.max(0, Math.round(baseWind + windChange)),
    airQuality: Math.max(0, Math.min(100, Math.round(baseAirQuality + airQualityChange))),
    changes: {
      temp: tempChange,
      rain: rainChange,
      wind: windChange,
      airQuality: airQualityChange,
    }
  };
};

export function InteractivePrediction({ city }: InteractivePredictionProps) {
  const [factors, setFactors] = useState<FactorLevels>({
    pollution: 50,
    traficRoutier: 50,
    industrialActivity: 50,
    vegetation: 50,
  });

  const results = useMemo(() => calculateImpact(factors), [factors]);

  const updateFactor = (key: keyof FactorLevels, value: number) => {
    setFactors(prev => ({ ...prev, [key]: value }));
  };

  const resetFactors = () => {
    setFactors({
      pollution: 50,
      traficRoutier: 50,
      industrialActivity: 50,
      vegetation: 50,
    });
  };

  const getImpactDescription = () => {
    const impacts = [];
    
    if (factors.pollution < 30) {
      impacts.push("La réduction de pollution améliore significativement la qualité de l'air et diminue légèrement la température.");
    } else if (factors.pollution > 70) {
      impacts.push("L'augmentation de pollution dégrade la qualité de l'air et contribue à l'effet de chaleur urbain.");
    }

    if (factors.traficRoutier < 30) {
      impacts.push("La diminution du trafic routier réduit les émissions de CO2 et améliore la qualité de l'air.");
    } else if (factors.traficRoutier > 70) {
      impacts.push("Le trafic routier intense augmente la pollution atmosphérique et crée un effet d'îlot de chaleur urbain.");
    }

    if (factors.vegetation > 70) {
      impacts.push("Une végétation abondante rafraîchit l'air ambiant grâce à l'évapotranspiration et améliore la qualité de l'air.");
    } else if (factors.vegetation < 30) {
      impacts.push("Le manque de végétation contribue à l'augmentation de la température et réduit la filtration naturelle de l'air.");
    }

    if (factors.industrialActivity > 70) {
      impacts.push("Une activité industrielle élevée augmente les émissions polluantes et la température locale.");
    }

    return impacts.length > 0 ? impacts : ["Les paramètres sont à des niveaux standards. Ajustez les curseurs pour voir l'impact sur la météo."];
  };

  const getCorrelationStrength = (change: number) => {
    const abs = Math.abs(change);
    if (abs < 1) return { label: 'Faible', color: styles.weakImpact || 'text-gray-600' };
    if (abs < 3) return { label: 'Modéré', color: styles.moderateImpact || 'text-orange-600' };
    return { label: 'Fort', color: styles.strongImpact || 'text-red-600' };
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.header}>Prédictions Interactives - {city}</h2>
        
        <div className={styles.infoBox}>
          <div className={styles.infoContent}>
            <Info className={styles.infoIcon} />
            <div>
              <h3 className={styles.infoTitle}>Comment ça fonctionne ?</h3>
              <p className={styles.infoText}>
                Ajustez les curseurs ci-dessous pour modifier les facteurs environnementaux. 
                Vous verrez en temps réel comment chaque paramètre influence la météo et la qualité de l'air.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Ajustez les Paramètres</h3>

            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <div className={styles.sliderLabel}>
                  <Cloud className={`${styles.sliderIcon} text-purple-600`} />
                  <label className="text-gray-700">Niveau de Pollution</label>
                </div>
                <span className={styles.sliderValue}>{factors.pollution}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.pollution}
                onChange={(e) => updateFactor('pollution', Number(e.target.value))}
                className={`${styles.slider} ${styles.sliderPurple}`}
              />
              <p className={styles.sliderDescription}>
                {factors.pollution < 30 && "✓ Air pur - Excellent pour la santé"}
                {factors.pollution >= 30 && factors.pollution < 70 && "⚠ Pollution modérée"}
                {factors.pollution >= 70 && "⚠️ Pollution élevée - Impact négatif"}
              </p>
            </div>

            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <div className={styles.sliderLabel}>
                  <Car className={`${styles.sliderIcon} text-blue-600`} />
                  <label className="text-gray-700">Trafic Routier</label>
                </div>
                <span className={styles.sliderValue}>{factors.traficRoutier}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.traficRoutier}
                onChange={(e) => updateFactor('traficRoutier', Number(e.target.value))}
                className={`${styles.slider} ${styles.sliderBlue}`}
              />
              <p className={styles.sliderDescription}>
                {factors.traficRoutier < 30 && "✓ Trafic fluide - Faibles émissions"}
                {factors.traficRoutier >= 30 && factors.traficRoutier < 70 && "⚠ Trafic normal"}
                {factors.traficRoutier >= 70 && "⚠️ Trafic dense - Émissions élevées"}
              </p>
            </div>

            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <div className={styles.sliderLabel}>
                  <Factory className={`${styles.sliderIcon} text-gray-600`} />
                  <label className="text-gray-700">Activité Industrielle</label>
                </div>
                <span className={styles.sliderValue}>{factors.industrialActivity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.industrialActivity}
                onChange={(e) => updateFactor('industrialActivity', Number(e.target.value))}
                className={`${styles.slider} ${styles.sliderGray}`}
              />
              <p className={styles.sliderDescription}>
                {factors.industrialActivity < 30 && "✓ Activité faible - Impact minimal"}
                {factors.industrialActivity >= 30 && factors.industrialActivity < 70 && "⚠ Activité modérée"}
                {factors.industrialActivity >= 70 && "⚠️ Activité intense - Impact important"}
              </p>
            </div>

            <div className={styles.sliderGroup}>
              <div className={styles.sliderHeader}>
                <div className={styles.sliderLabel}>
                  <span className="text-xl">🌳</span>
                  <label className="text-gray-700">Couverture Végétale</label>
                </div>
                <span className={styles.sliderValue}>{factors.vegetation}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={factors.vegetation}
                onChange={(e) => updateFactor('vegetation', Number(e.target.value))}
                className={`${styles.slider} ${styles.sliderGreen}`}
              />
              <p className={styles.sliderDescription}>
                {factors.vegetation < 30 && "⚠️ Peu de végétation - Effet îlot de chaleur"}
                {factors.vegetation >= 30 && factors.vegetation < 70 && "⚠ Végétation modérée"}
                {factors.vegetation >= 70 && "✓ Végétation abondante - Effet rafraîchissant"}
              </p>
            </div>

            <button onClick={resetFactors} className={styles.resetButton}>
              Réinitialiser les valeurs
            </button>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Impact sur la Météo</h3>

            <div className={`${styles.resultCard} ${styles.temperatureCard}`}>
              <div className={styles.resultHeader}>
                <div className={styles.resultLabel}>
                  <span className="text-2xl">🌡️</span>
                  <span className="text-gray-700">Température</span>
                </div>
                <div className={`${styles.resultValue} text-red-600`}>{results.temperature}°C</div>
              </div>
              <div className={styles.resultChange}>
                {results.changes.temp > 0 ? (
                  <>
                    <TrendingUp className={`${styles.resultChangeIcon} text-red-600`} />
                    <span>+{results.changes.temp.toFixed(1)}°C par rapport à la base</span>
                  </>
                ) : results.changes.temp < 0 ? (
                  <>
                    <TrendingDown className={`${styles.resultChangeIcon} text-blue-600`} />
                    <span>{results.changes.temp.toFixed(1)}°C par rapport à la base</span>
                  </>
                ) : (
                  <span>Température normale</span>
                )}
              </div>
              <div className={styles.resultImpact}>
                <span className={getCorrelationStrength(results.changes.temp).color}>
                  Impact {getCorrelationStrength(results.changes.temp).label}
                </span>
              </div>
            </div>

            <div className={`${styles.resultCard} ${styles.airQualityCard}`}>
              <div className={styles.resultHeader}>
                <div className={styles.resultLabel}>
                  <Gauge className={`${styles.resultIcon} text-green-600`} />
                  <span className="text-gray-700">Qualité de l'Air</span>
                </div>
                <div className={`${styles.resultValue} text-green-600`}>{results.airQuality}/100</div>
              </div>
              <div className={styles.resultChange}>
                {results.changes.airQuality > 0 ? (
                  <>
                    <TrendingUp className={`${styles.resultChangeIcon} text-green-600`} />
                    <span>+{results.changes.airQuality.toFixed(1)} points</span>
                  </>
                ) : results.changes.airQuality < 0 ? (
                  <>
                    <TrendingDown className={`${styles.resultChangeIcon} text-red-600`} />
                    <span>{results.changes.airQuality.toFixed(1)} points</span>
                  </>
                ) : (
                  <span>Qualité normale</span>
                )}
              </div>
              <div className={styles.resultImpact}>
                <span className={getCorrelationStrength(results.changes.airQuality).color}>
                  Impact {getCorrelationStrength(results.changes.airQuality).label}
                </span>
              </div>
            </div>

            <div className={`${styles.resultCard} ${styles.rainCard}`}>
              <div className={styles.resultHeader}>
                <div className={styles.resultLabel}>
                  <Droplets className={`${styles.resultIcon} text-blue-600`} />
                  <span className="text-gray-700">Probabilité de Pluie</span>
                </div>
                <div className={`${styles.resultValue} text-blue-600`}>{results.rain}%</div>
              </div>
              <div className={styles.resultChange}>
                {results.changes.rain > 0 ? (
                  <>
                    <TrendingUp className={`${styles.resultChangeIcon} text-blue-600`} />
                    <span>+{results.changes.rain.toFixed(1)}% par rapport à la base</span>
                  </>
                ) : results.changes.rain < 0 ? (
                  <>
                    <TrendingDown className={`${styles.resultChangeIcon} text-orange-600`} />
                    <span>{results.changes.rain.toFixed(1)}% par rapport à la base</span>
                  </>
                ) : (
                  <span>Probabilité normale</span>
                )}
              </div>
            </div>

            <div className={`${styles.resultCard} ${styles.windCard}`}>
              <div className={styles.resultHeader}>
                <div className={styles.resultLabel}>
                  <Wind className={`${styles.resultIcon} text-cyan-600`} />
                  <span className="text-gray-700">Vent</span>
                </div>
                <div className={`${styles.resultValue} text-cyan-600`}>{results.wind} km/h</div>
              </div>
              <div className={styles.resultChange}>
                {results.changes.wind > 0 ? (
                  <>
                    <TrendingUp className={`${styles.resultChangeIcon} text-cyan-600`} />
                    <span>+{results.changes.wind.toFixed(1)} km/h</span>
                  </>
                ) : results.changes.wind < 0 ? (
                  <>
                    <TrendingDown className={`${styles.resultChangeIcon} text-gray-600`} />
                    <span>{results.changes.wind.toFixed(1)} km/h</span>
                  </>
                ) : (
                  <span>Vitesse normale</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.analysisHeader}>
          <AlertTriangle className={styles.analysisIcon} />
          <h3 className={styles.analysisTitle}>Analyse d'Impact</h3>
        </div>

        <div className={styles.analysisContent}>
          {getImpactDescription().map((impact, index) => (
            <div key={index} className={styles.analysisItem}>
              <p className={styles.analysisText}>{impact}</p>
            </div>
          ))}
        </div>

        <div className={styles.bottomGrid}>
          <div className={`${styles.infoCard} ${styles.correlationsCard}`}>
            <h4 className={`${styles.infoCardTitle} text-indigo-900`}>Corrélations Principales</h4>
            <ul className={styles.infoCardList}>
              <li>• Pollution ↑ → Température ↑ (effet de serre urbain)</li>
              <li>• Trafic ↑ → Qualité air ↓ (émissions CO2)</li>
              <li>• Végétation ↑ → Température ↓ (évapotranspiration)</li>
              <li>• Industrie ↑ → Pollution ↑ (particules fines)</li>
            </ul>
          </div>

          <div className={`${styles.infoCard} ${styles.recommendationsCard}`}>
            <h4 className={`${styles.infoCardTitle} text-green-900`}>Recommandations</h4>
            <ul className={styles.infoCardList}>
              <li>• Augmenter la végétation urbaine refroidit la ville</li>
              <li>• Réduire le trafic améliore significativement l'air</li>
              <li>• La pollution a un effet direct sur la santé</li>
              <li>• L'activité industrielle impacte le climat local</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
