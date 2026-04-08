import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Eye, Zap } from 'lucide-react';
import styles from './DogCard.module.css';

const energyColor = { Low:'#6BAA75', Medium:'#F5A623', High:'#E87070', 'Very High':'#9B59B6' };

export default function DogCard({ dog }) {
  const [connected, setConnected] = useState(false);
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <div className={styles.imgWrap} onClick={() => navigate(`/dog/${dog.id}`)}>
        <img src={dog.avatar} alt={dog.name} className={styles.img} />
        <div className={styles.overlay}>
          <Eye size={18} /> View Profile
        </div>
        <span className={styles.location}>📍 {dog.location}</span>
      </div>
      <div className={styles.info}>
        <div className={styles.nameRow}>
          <span className={styles.name}>{dog.name}</span>
          {dog.vaccinated && <span className={styles.vacc} title="Vaccinated">✅</span>}
        </div>
        <span className={styles.breed}>{dog.breed} · {dog.age} · {dog.gender}</span>
        <div className={styles.energyRow}>
          <Zap size={12} style={{color: energyColor[dog.energy] || '#aaa'}}/>
          <span style={{color: energyColor[dog.energy], fontWeight:700, fontSize:'0.76rem'}}>
            {dog.energy} Energy
          </span>
        </div>
        <button
          className={`${styles.connectBtn} ${connected ? styles.connected : ''}`}
          onClick={() => setConnected(c => !c)}
        >
          <UserPlus size={14} />
          {connected ? 'Connected 🐾' : 'Connect'}
        </button>
      </div>
    </div>
  );
}
