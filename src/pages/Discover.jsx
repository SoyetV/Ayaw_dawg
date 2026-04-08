import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { DOGS } from '../data/seed';
import DogCard from '../components/DogCard';
import styles from './Discover.module.css';

const BREEDS   = ['All Breeds', ...new Set(DOGS.map(d => d.breed))];
const SIZES    = ['All Sizes', 'Small', 'Medium', 'Large'];
const ENERGIES = ['All Energy', 'Low', 'Medium', 'High', 'Very High'];
const LOCS     = ['All Locations', ...new Set(DOGS.map(d => d.location))];

export default function Discover() {
  const [query,   setQuery]   = useState('');
  const [breed,   setBreed]   = useState('All Breeds');
  const [size,    setSize]    = useState('All Sizes');
  const [energy,  setEnergy]  = useState('All Energy');
  const [loc,     setLoc]     = useState('All Locations');

  const filtered = useMemo(() => DOGS.filter(d => {
    if (query   && !d.name.toLowerCase().includes(query.toLowerCase()) && !d.breed.toLowerCase().includes(query.toLowerCase())) return false;
    if (breed   !== 'All Breeds'    && d.breed    !== breed)   return false;
    if (size    !== 'All Sizes'     && d.size     !== size)    return false;
    if (energy  !== 'All Energy'    && d.energy   !== energy)  return false;
    if (loc     !== 'All Locations' && d.location !== loc)     return false;
    return true;
  }), [query, breed, size, energy, loc]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Discover Dogs 🔍</h1>
        <p className={styles.sub}>Find playmates and friends near you in Cebu!</p>
      </div>

      <div className={styles.filterBar}>
        <div className={styles.searchWrap}>
          <Search size={16} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Search by name or breed..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <SlidersHorizontal size={16} className={styles.filterIcon} />
        <select className={styles.select} value={breed}  onChange={e => setBreed(e.target.value)}>
          {BREEDS.map(b => <option key={b}>{b}</option>)}
        </select>
        <select className={styles.select} value={size}   onChange={e => setSize(e.target.value)}>
          {SIZES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className={styles.select} value={energy} onChange={e => setEnergy(e.target.value)}>
          {ENERGIES.map(e => <option key={e}>{e}</option>)}
        </select>
        <select className={styles.select} value={loc}    onChange={e => setLoc(e.target.value)}>
          {LOCS.map(l => <option key={l}>{l}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <span>🐾</span>
          <p>No dogs found matching your filters.</p>
          <button onClick={() => { setQuery(''); setBreed('All Breeds'); setSize('All Sizes'); setEnergy('All Energy'); setLoc('All Locations'); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map(dog => <DogCard key={dog.id} dog={dog} />)}
        </div>
      )}
    </div>
  );
}
