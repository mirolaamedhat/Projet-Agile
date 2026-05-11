import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Info } from 'lucide-react';
import styles from './HistoricalGraphics.module.css';

interface HistoricalGraphicsProps {
  city: string;
}

const generateHistoricalData = (city: string) => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
  const hash = city.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  return months.map((month, i) => {
    const tempBase = 5 + i * 1.5 - (i > 6 ? (i - 6) * 1.5 : 0);
    const variation = Math.sin(i + hash) * 3;
    
    return {
      month,
      température: Math.round(tempBase + variation),
      pluie: Math.round(30 + Math.sin((i + hash) * 0.5) * 20),
      pollution: Math.round(40 + (hash % 20) + Math.cos(i) * 15),
      vent: Math.round(15 + Math.sin((i + hash) * 0.7) * 8),
    };
  });
};

const extremeEvents = [
  {
    date: '15 Juillet 2024',
    event: 'Canicule Exceptionnelle',
    temp: '42°C',
    reason: 'Anticyclone persistant et flux d\'air chaud en provenance du Sahara',
    icon: '🌡️',
    color: 'red',
  },
  {
    date: '3 Janvier 2024',
    event: 'Vague de Froid',
    temp: '-8°C',
    reason: 'Masse d\'air polaire descendant par l\'Europe du Nord',
    icon: '❄️',
    color: 'blue',
  },
  {
    date: '22 Septembre 2024',
    event: 'Tornade',
    temp: '18°C',
    reason: 'Collision de masses d\'air chaud et froid, créant une forte instabilité atmosphérique',
    icon: '🌪️',
    color: 'purple',
  },
  {
    date: '10 Novembre 2024',
    event: 'Pluies Diluviennes',
    temp: '12°C',
    reason: 'Épisode cévenol intense avec remontée d\'air méditerranéen humide',
    icon: '🌊',
    color: 'cyan',
  },
];

export function HistoricalGraphics({ city }: HistoricalGraphicsProps) {
  const data = generateHistoricalData(city);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.header}>Historique Météorologique - {city}</h2>
        
        <div className={styles.chartSection}>
          <h3 className={styles.chartTitle}>Évolution Annuelle des Températures</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="température" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ fill: '#ef4444', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartSection}>
          <h3 className={styles.chartTitle}>Précipitations et Pollution Mensuelle</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Bar dataKey="pluie" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="pollution" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartSection}>
          <h3 className={styles.chartTitle}>Vitesse du Vent Moyenne</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="vent" 
                stroke="#06b6d4" 
                strokeWidth={3}
                dot={{ fill: '#06b6d4', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.eventsHeader}>
          <AlertTriangle className={styles.eventsIcon} />
          <h2 className={styles.eventsTitle}>Événements Extrêmes Analysés</h2>
        </div>

        <div className={styles.eventsGrid}>
          {extremeEvents.map((event, index) => (
            <div 
              key={index}
              className={styles.eventCard}
              style={{ 
                borderColor: event.color === 'red' ? '#fca5a5' : 
                            event.color === 'blue' ? '#93c5fd' : 
                            event.color === 'purple' ? '#d8b4fe' : '#67e8f9',
                backgroundColor: event.color === 'red' ? '#fee2e2' : 
                               event.color === 'blue' ? '#dbeafe' : 
                               event.color === 'purple' ? '#fae8ff' : '#cffafe'
              }}
            >
              <div className={styles.eventHeader}>
                <div className={styles.eventTitleSection}>
                  <div className={styles.eventTitleRow}>
                    <span className={styles.eventEmoji}>{event.icon}</span>
                    <h3 className={styles.eventName}>{event.event}</h3>
                  </div>
                  <p className={styles.eventDate}>{event.date}</p>
                </div>
                <div 
                  className={styles.eventTemp}
                  style={{ 
                    borderColor: event.color === 'red' ? '#fca5a5' : 
                                event.color === 'blue' ? '#93c5fd' : 
                                event.color === 'purple' ? '#d8b4fe' : '#67e8f9'
                  }}
                >
                  <p className={styles.eventTempText}>{event.temp}</p>
                </div>
              </div>

              <div className={styles.eventReason}>
                <Info className={styles.eventReasonIcon} />
                <div>
                  <p className={styles.eventReasonText}>{event.reason}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <h3 className={styles.observationsTitle}>Observations Clés</h3>
        <div className={styles.statsGrid}>
          <div className={`${styles.statCard} ${styles.heatStat}`}>
            <p className={styles.statLabel}>Pic de Chaleur</p>
            <p className={`${styles.statValue} ${styles.heatValue}`}>42°C</p>
            <p className={styles.statDate}>Juillet 2024</p>
          </div>
          <div className={`${styles.statCard} ${styles.rainStat}`}>
            <p className={styles.statLabel}>Précipitations Max</p>
            <p className={`${styles.statValue} ${styles.rainValue}`}>156mm</p>
            <p className={styles.statDate}>Novembre 2024</p>
          </div>
          <div className={`${styles.statCard} ${styles.pollutionStat}`}>
            <p className={styles.statLabel}>Pollution Max</p>
            <p className={`${styles.statValue} ${styles.pollutionValue}`}>92 μg/m³</p>
            <p className={styles.statDate}>Janvier 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
}
