import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Edit3, CalendarDays, MessageCircle, UserPlus, Camera } from 'lucide-react';
import { ME, DOGS, POSTS } from '../data/seed';
import PostCard from '../components/PostCard';
import styles from './Profile.module.css';

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isMe = id === 'me';
  const dog = isMe ? ME : DOGS.find(d => d.id === Number(id)) || ME;
  const myPosts = POSTS.filter(p => p.dog.id === dog.id);
  const [connected, setConnected] = useState(false);

  const infoRows = [
    ['Breed', dog.breed], ['Age', dog.age], ['Gender', dog.gender],
    ['Size', dog.size],   ['Energy', dog.energy],
    ['Vaccinated', dog.vaccinated ? '✅ Yes' : '❌ No'],
    ['Location', dog.location],
  ];

  return (
    <div className={styles.page}>

      {/* Cover */}
      <div className={styles.coverWrap}>
        <img src={dog.cover} alt="Cover" className={styles.cover} />
        {isMe && (
          <button className={styles.editCover}><Camera size={14}/> Edit Cover</button>
        )}
        <div className={styles.coverOverlay} />
      </div>

      {/* Info bar */}
      <div className={styles.infoBar}>
        <div className={styles.avatarWrap}>
          <img src={dog.avatar} alt={dog.name} className={styles.avatar} />
          {isMe && <button className={styles.editAvatar}><Camera size={12}/></button>}
        </div>

        <div className={styles.details}>
          <div className={styles.nameRow}>
            <h1 className={styles.name}>{dog.name}</h1>
            {dog.vaccinated && <span className={styles.vaccBadge}>✅ Vaccinated</span>}
          </div>
          <p className={styles.breed}>{dog.breed} · {dog.gender} · {dog.age} · {dog.location}</p>
          <p className={styles.bio}>{dog.bio}</p>

          <div className={styles.statsRow}>
            <div className={styles.stat}><strong>{dog.friends}</strong><span>Friends</span></div>
            <div className={styles.stat}><strong>{dog.posts}</strong><span>Posts</span></div>
            <div className={styles.stat}><strong>{dog.playdates}</strong><span>Playdates</span></div>
          </div>

          <div className={styles.actions}>
            {isMe ? (
              <>
                <button className={styles.btnPrimary}><Edit3 size={15}/> Edit Profile</button>
                <button className={styles.btnOutline}><CalendarDays size={15}/> Add Playdate</button>
                <button className={styles.btnOutline}><Camera size={15}/> Add Photos</button>
              </>
            ) : (
              <>
                <button className={`${styles.btnPrimary} ${connected ? styles.connected : ''}`}
                  onClick={() => setConnected(c => !c)}>
                  <UserPlus size={15}/> {connected ? 'Connected 🐾' : 'Connect'}
                </button>
                <button className={styles.btnOutline} onClick={() => navigate('/messages')}>
                  <MessageCircle size={15}/> Message
                </button>
                <button className={styles.btnOutline}><CalendarDays size={15}/> Playdate</button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.leftCol}>

          {/* About */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>📋 About {dog.name}</h3>
            <div className={styles.infoGrid}>
              {infoRows.map(([label, val]) => (
                <div key={label} className={styles.infoRow}>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.infoVal}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Photos */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>📸 Photos</h3>
              <button className={styles.seeAllBtn}>See All</button>
            </div>
            <div className={styles.photoGrid}>
              {dog.photos.map((src, i) => (
                <img key={i} src={src} alt="" className={styles.photo} />
              ))}
            </div>
          </div>

        </div>

        <div className={styles.rightCol}>
          <h3 className={styles.sectionTitle}>🐾 Posts</h3>
          {myPosts.length > 0 ? (
            myPosts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <div className={styles.noPosts}>
              <span>🐾</span>
              <p>No posts yet. Share your first moment!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
