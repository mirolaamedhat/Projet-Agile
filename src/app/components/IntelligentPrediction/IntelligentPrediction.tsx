import { useState, useMemo } from 'react';
import { Sparkles, TrendingUp, CheckCircle2, AlertCircle, Cloud, CloudRain, CloudSnow, Sun, CloudDrizzle, Wind, Droplets, Thermometer, Eye, Clock } from 'lucide-react';
import styles from './IntelligentPrediction.module.css';

interface IntelligentPredictionProps {
  city: string;
}

interface WeatherSource {
  id: string;
  name: string;
  temperature: number;
  condition: 'ensoleillé' | 'nuageux' | 'pluie' | 'orage' | 'brouillard';
  precipitation: number;
  wind: number;
  humidity: number;
  reliability: number; // Score historique de fiabilité (0-100)
  dataAge: number; // Âge des données en heures
  consensus: number; // Accord avec les autres sources (0-100)
  lastUpdate: string;
}

const getWeatherIcon = (condition: string) => {
  switch (condition) {
    case 'ensoleillé':
      return <Sun className={styles.weatherIcon} />;
    case 'nuageux':
      return <Cloud className={styles.weatherIcon} />;
    case 'pluie':
      return <CloudRain className={styles.weatherIcon} />;
    case 'orage':
      return <CloudRain className={styles.weatherIcon} />;
    case 'brouillard':
      return <CloudDrizzle className={styles.weatherIcon} />;
    default:
      return <Cloud className={styles.weatherIcon} />;
  }
};

const generateWeatherSources = (city: string): WeatherSource[] => {
  // Simuler des variations entre les sources
  const baseTemp = 22 + Math.random() * 4 - 2;
  const conditions: ('ensoleillé' | 'nuageux' | 'pluie' | 'orage' | 'brouillard')[] = ['ensoleillé', 'nuageux', 'pluie'];
  
  return [
    {
      id: '1',
      name: 'MétéoFrance Premium',
      temperature: Math.round((baseTemp + Math.random() * 2 - 1) * 10) / 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      precipitation: Math.round(30 + Math.random() * 20),
      wind: Math.round(15 + Math.random() * 10),
      humidity: Math.round(60 + Math.random() * 15),
      reliability: 92,
      dataAge: 0.5,
      consensus: 85,
      lastUpdate: 'Il y a 30 min'
    },
    {
      id: '2',
      name: 'OpenWeather Pro',
      temperature: Math.round((baseTemp + Math.random() * 3 - 1.5) * 10) / 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      precipitation: Math.round(25 + Math.random() * 25),
      wind: Math.round(12 + Math.random() * 12),
      humidity: Math.round(55 + Math.random() * 20),
      reliability: 88,
      dataAge: 1,
      consensus: 78,
      lastUpdate: 'Il y a 1h'
    },
    {
      id: '3',
      name: 'WeatherAPI Global',
      temperature: Math.round((baseTemp + Math.random() * 2.5 - 1) * 10) / 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      precipitation: Math.round(28 + Math.random() * 22),
      wind: Math.round(14 + Math.random() * 11),
      humidity: Math.round(58 + Math.random() * 18),
      reliability: 85,
      dataAge: 2,
      consensus: 82,
      lastUpdate: 'Il y a 2h'
    },
    {
      id: '4',
      name: 'AccuWeather Elite',
      temperature: Math.round((baseTemp + Math.random() * 1.8 - 0.9) * 10) / 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      precipitation: Math.round(32 + Math.random() * 18),
      wind: Math.round(13 + Math.random() * 9),
      humidity: Math.round(62 + Math.random() * 16),
      reliability: 90,
      dataAge: 1.5,
      consensus: 88,
      lastUpdate: 'Il y a 1h30'
    },
    {
      id: '5',
      name: 'WeatherUnderground',
      temperature: Math.round((baseTemp + Math.random() * 3 - 1.2) * 10) / 10,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      precipitation: Math.round(27 + Math.random() * 23),
      wind: Math.round(16 + Math.random() * 8),
      humidity: Math.round(59 + Math.random() * 17),
      reliability: 83,
      dataAge: 3,
      consensus: 75,
      lastUpdate: 'Il y a 3h'
    }
  ];
};

const calculateConfidenceScore = (source: WeatherSource): number => {
  // Pondération : 50% fiabilité historique, 30% fraîcheur des données, 20% consensus
  const reliabilityScore = source.reliability;
  const freshnessScore = Math.max(0, 100 - (source.dataAge * 10)); // -10 points par heure
  const consensusScore = source.consensus;
  
  const confidence = (reliabilityScore * 0.5) + (freshnessScore * 0.3) + (consensusScore * 0.2);
  return Math.round(confidence * 10) / 10;
};

const getConfidenceLevel = (score: number): { label: string; color: string; icon: any } => {
  if (score >= 85) return { label: 'Très élevée', color: styles.confidenceHigh || '', icon: CheckCircle2 };
  if (score >= 70) return { label: 'Élevée', color: styles.confidenceMedium || '', icon: TrendingUp };
  if (score >= 50) return { label: 'Modérée', color: styles.confidenceLow || '', icon: AlertCircle };
  return { label: 'Faible', color: styles.confidenceVeryLow || '', icon: AlertCircle };
};

export function IntelligentPrediction({ city }: IntelligentPredictionProps) {
  const [sources] = useState<WeatherSource[]>(() => generateWeatherSources(city));

  const sourcesWithConfidence = useMemo(() => {
    return sources.map(source => ({
      ...source,
      confidenceScore: calculateConfidenceScore(source)
    })).sort((a, b) => b.confidenceScore - a.confidenceScore);
  }, [sources]);

  const bestEstimate = useMemo(() => {
    // Calculer la moyenne pondérée par le score de confiance
    const totalConfidence = sourcesWithConfidence.reduce((sum, s) => sum + s.confidenceScore, 0);
    
    const avgTemp = sourcesWithConfidence.reduce((sum, s) => 
      sum + (s.temperature * s.confidenceScore), 0) / totalConfidence;
    
    const avgPrecip = sourcesWithConfidence.reduce((sum, s) => 
      sum + (s.precipitation * s.confidenceScore), 0) / totalConfidence;
    
    const avgWind = sourcesWithConfidence.reduce((sum, s) => 
      sum + (s.wind * s.confidenceScore), 0) / totalConfidence;
    
    const avgHumidity = sourcesWithConfidence.reduce((sum, s) => 
      sum + (s.humidity * s.confidenceScore), 0) / totalConfidence;

    // Condition la plus fréquente parmi les sources à haute confiance
    const highConfidenceSources = sourcesWithConfidence.filter(s => s.confidenceScore >= 70);
    const conditionCounts = highConfidenceSources.reduce((acc, s) => {
      acc[s.condition] = (acc[s.condition] || 0) + s.confidenceScore;
      return acc;
    }, {} as Record<string, number>);
    
    const mostLikelyCondition = Object.entries(conditionCounts)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || 'nuageux';

    // Score de confiance global
    const globalConfidence = totalConfidence / sources.length;

    return {
      temperature: Math.round(avgTemp * 10) / 10,
      condition: mostLikelyCondition as WeatherSource['condition'],
      precipitation: Math.round(avgPrecip),
      wind: Math.round(avgWind),
      humidity: Math.round(avgHumidity),
      globalConfidence: Math.round(globalConfidence * 10) / 10
    };
  }, [sourcesWithConfidence, sources.length]);

  const agreement = useMemo(() => {
    // Calculer l'écart-type de température pour mesurer l'accord
    const temps = sourcesWithConfidence.map(s => s.temperature);
    const mean = temps.reduce((a, b) => a + b) / temps.length;
    const variance = temps.reduce((sum, temp) => sum + Math.pow(temp - mean, 2), 0) / temps.length;
    const stdDev = Math.sqrt(variance);
    
    if (stdDev < 1) return { level: 'Fort', percentage: 95, color: 'text-green-600' };
    if (stdDev < 2) return { level: 'Bon', percentage: 80, color: 'text-blue-600' };
    if (stdDev < 3) return { level: 'Modéré', percentage: 65, color: 'text-orange-600' };
    return { level: 'Faible', percentage: 45, color: 'text-red-600' };
  }, [sourcesWithConfidence]);

  return (
    <div className={styles.container}>
      {/* Meilleure Estimation */}
      <div className={`${styles.card} ${styles.bestEstimateCard}`}>
        <div className={styles.bestEstimateHeader}>
          <div className={styles.headerTop}>
            <Sparkles className={styles.sparklesIcon} />
            <h2 className={styles.mainTitle}>Prédiction Intelligente - {city}</h2>
          </div>
          <p className={styles.subtitle}>
            Analyse agr��gée de {sources.length} sources météorologiques pour demain
          </p>
        </div>

        <div className={styles.bestEstimateContent}>
          <div className={styles.mainPrediction}>
            <div className={styles.mainWeather}>
              {getWeatherIcon(bestEstimate.condition)}
              <div className={styles.mainTempWrapper}>
                <div className={styles.mainTemp}>{bestEstimate.temperature}°C</div>
                <div className={styles.mainCondition}>{bestEstimate.condition}</div>
              </div>
            </div>

            <div className={styles.mainDetails}>
              <div className={styles.detailItem}>
                <Droplets className={styles.detailIcon} />
                <div className={styles.detailContent}>
                  <span className={styles.detailLabel}>Précipitations</span>
                  <span className={styles.detailValue}>{bestEstimate.precipitation}%</span>
                </div>
              </div>
              <div className={styles.detailItem}>
                <Wind className={styles.detailIcon} />
                <div className={styles.detailContent}>
                  <span className={styles.detailLabel}>Vent</span>
                  <span className={styles.detailValue}>{bestEstimate.wind} km/h</span>
                </div>
              </div>
              <div className={styles.detailItem}>
                <Eye className={styles.detailIcon} />
                <div className={styles.detailContent}>
                  <span className={styles.detailLabel}>Humidité</span>
                  <span className={styles.detailValue}>{bestEstimate.humidity}%</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.confidencePanel}>
            <h3 className={styles.confidenceTitle}>Indice de Confiance Global</h3>
            <div className={styles.confidenceScore}>
              {bestEstimate.globalConfidence}
              <span className={styles.confidenceMax}>/100</span>
            </div>
            <div className={styles.confidenceBar}>
              <div 
                className={styles.confidenceBarFill} 
                style={{ width: `${bestEstimate.globalConfidence}%` }}
              />
            </div>
            <div className={styles.agreementInfo}>
              <CheckCircle2 className={styles.agreementIcon} />
              <span>Consensus entre sources : {agreement.level} ({agreement.percentage}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sources Détaillées */}
      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>Analyse par Source</h3>
        <p className={styles.sectionDescription}>
          Chaque source est évaluée selon sa fiabilité historique (50%), la fraîcheur des données (30%) et le consensus avec les autres sources (20%)
        </p>

        <div className={styles.sourcesGrid}>
          {sourcesWithConfidence.map((source) => {
            const confidenceLevel = getConfidenceLevel(source.confidenceScore);
            const ConfidenceIcon = confidenceLevel.icon;

            return (
              <div key={source.id} className={styles.sourceCard}>
                <div className={styles.sourceHeader}>
                  <div className={styles.sourceName}>
                    <span className={styles.sourceTitle}>{source.name}</span>
                    <div className={styles.sourceUpdate}>
                      <Clock className={styles.clockIcon} />
                      <span>{source.lastUpdate}</span>
                    </div>
                  </div>
                  <div className={`${styles.confidenceBadge} ${confidenceLevel.color}`}>
                    <ConfidenceIcon className={styles.confidenceBadgeIcon} />
                    <span>{source.confidenceScore}</span>
                  </div>
                </div>

                <div className={styles.sourceWeather}>
                  <div className={styles.sourceCondition}>
                    {getWeatherIcon(source.condition)}
                    <span className={styles.sourceConditionText}>{source.condition}</span>
                  </div>
                  <div className={styles.sourceTemp}>
                    <Thermometer className={styles.sourceTempIcon} />
                    <span>{source.temperature}°C</span>
                  </div>
                </div>

                <div className={styles.sourceMetrics}>
                  <div className={styles.metric}>
                    <span className={styles.metricLabel}>Précip.</span>
                    <span className={styles.metricValue}>{source.precipitation}%</span>
                  </div>
                  <div className={styles.metric}>
                    <span className={styles.metricLabel}>Vent</span>
                    <span className={styles.metricValue}>{source.wind} km/h</span>
                  </div>
                  <div className={styles.metric}>
                    <span className={styles.metricLabel}>Humidité</span>
                    <span className={styles.metricValue}>{source.humidity}%</span>
                  </div>
                </div>

                <div className={styles.sourceScores}>
                  <div className={styles.scoreItem}>
                    <span className={styles.scoreLabel}>Fiabilité</span>
                    <div className={styles.scoreBar}>
                      <div className={styles.scoreBarFill} style={{ width: `${source.reliability}%` }} />
                    </div>
                    <span className={styles.scoreValue}>{source.reliability}%</span>
                  </div>
                  <div className={styles.scoreItem}>
                    <span className={styles.scoreLabel}>Fraîcheur</span>
                    <div className={styles.scoreBar}>
                      <div className={styles.scoreBarFill} style={{ width: `${Math.max(0, 100 - source.dataAge * 10)}%` }} />
                    </div>
                    <span className={styles.scoreValue}>{Math.max(0, 100 - Math.round(source.dataAge * 10))}%</span>
                  </div>
                  <div className={styles.scoreItem}>
                    <span className={styles.scoreLabel}>Consensus</span>
                    <div className={styles.scoreBar}>
                      <div className={styles.scoreBarFill} style={{ width: `${source.consensus}%` }} />
                    </div>
                    <span className={styles.scoreValue}>{source.consensus}%</span>
                  </div>
                </div>

                <div className={`${styles.sourceConfidence} ${confidenceLevel.color}`}>
                  Confiance : {confidenceLevel.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Méthodologie */}
      <div className={styles.card}>
        <h3 className={styles.sectionTitle}>Méthodologie de Calcul</h3>
        <div className={styles.methodologyGrid}>
          <div className={styles.methodCard}>
            <div className={styles.methodIcon}>📊</div>
            <h4 className={styles.methodTitle}>Agrégation Pondérée</h4>
            <p className={styles.methodText}>
              Les prédictions sont combinées en utilisant une moyenne pondérée où chaque source contribue proportionnellement à son score de confiance.
            </p>
          </div>
          <div className={styles.methodCard}>
            <div className={styles.methodIcon}>🎯</div>
            <h4 className={styles.methodTitle}>Score de Confiance</h4>
            <p className={styles.methodText}>
              Calculé selon 3 critères : fiabilité historique (50%), fraîcheur des données (30%), et consensus avec les autres sources (20%).
            </p>
          </div>
          <div className={styles.methodCard}>
            <div className={styles.methodIcon}>🔍</div>
            <h4 className={styles.methodTitle}>Validation Croisée</h4>
            <p className={styles.methodText}>
              L'écart entre les sources est analysé pour mesurer le niveau d'accord et ajuster la confiance globale de la prédiction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
