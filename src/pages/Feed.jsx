import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, MapPin, Send, UserPlus, CalendarDays } from 'lucide-react';
import { ME, DOGS, POSTS, STORIES, EVENTS, TAGS } from '../data/seed';
import PostCard from '../components/PostCard';
import styles from './Feed.module.css';

export default function Feed() {
  const navigate = useNavigate();
  const suggestions = DOGS.slice(0, 4);

  return (
    <div className={styles.layout}>

      {/* ─── LEFT SIDEBAR ─── */}
      <aside className={styles.left}>
        <div className={styles.meCard} onClick={() => navigate('/profile/me')}>
          <img src={ME.avatar} alt={ME.name} className={styles.meAvatar} />
          <div className={styles.meGradient} />
          <div className={styles.meInfo}>
            <h3 className={styles.meName}>{ME.name}</h3>
            <p className={styles.meBreed}>{ME.breed} · {ME.age}</p>
            <div className={styles.meStats}>
              <div><strong>{ME.friends}</strong><span>Friends</span></div>
              <div><strong>{ME.posts}</strong><span>Posts</span></div>
              <div><strong>{ME.playdates}</strong><span>Dates</span></div>
            </div>
          </div>
        </div>

        <nav className={styles.sideNav}>
          {[
            { icon:'🏠', label:'Home Feed',    to:'/' },
            { icon:'🔍', label:'Discover',     to:'/discover' },
            { icon:'💬', label:'Messages',     to:'/messages' },
            { icon:'🐕', label:'My Profile',   to:'/profile/me' },
            { icon:'📅', label:'Playdates',    to:'#' },
            { icon:'⭐', label:'Saved Pups',   to:'#' },
          ].map(item => (
            <button key={item.label} className={styles.sideLink}
              onClick={() => item.to !== '#' && navigate(item.to)}>
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* ─── MAIN FEED ─── */}
      <main className={styles.feed}>

        {/* Composer */}
        <div className={styles.composer}>
          <img src={ME.avatar} alt={ME.name} className={styles.composerAvatar} />
          <div className={styles.composerRight}>
            <div className={styles.composerInput} onClick={() => alert("Add post composer feature here!")}>
              What's {ME.name} up to today? 🐾
            </div>
            <div className={styles.composerActions}>
              <button className={styles.compBtn}><Camera size={15}/> Photo</button>
              <button className={styles.compBtn}><MapPin size={15}/> Location</button>
              <button className={styles.compPrimary}><Send size={15}/> Post</button>
            </div>
          </div>
        </div>

        {/* Stories */}
        <div className={styles.storiesBar}>
          <div className={styles.story}>
            <div className={styles.addStory}>＋</div>
            <span>Add Story</span>
          </div>
          {STORIES.map(s => (
            <button key={s.id} className={styles.story} onClick={() => alert(`${s.dog.name}'s story!`)}>
              <div className={styles.storyRing}>
                <img src={s.dog.avatar} alt={s.dog.name} />
              </div>
              <span>{s.dog.name}</span>
            </button>
          ))}
        </div>

        {/* Posts */}
        {POSTS.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </main>

      {/* ─── RIGHT SIDEBAR ─── */}
      <aside className={styles.right}>

        {/* Suggestions */}
        <div className={styles.widget}>
          <h4 className={styles.widgetTitle}>🔍 Suggested Matches</h4>
          <div className={styles.suggestList}>
            {suggestions.map(dog => (
              <div key={dog.id} className={styles.suggestItem}>
                <img src={dog.avatar} alt={dog.name} className={styles.suggestAvatar}
                  onClick={() => navigate(`/dog/${dog.id}`)} />
                <div className={styles.suggestInfo}>
                  <strong>{dog.name}</strong>
                  <span>{dog.breed} · {dog.age}</span>
                </div>
                <button className={styles.connectSm}><UserPlus size={14}/></button>
              </div>
            ))}
          </div>
          <button className={styles.seeAll} onClick={() => navigate('/discover')}>
            See all suggestions →
          </button>
        </div>

        {/* Events */}
        <div className={styles.widget}>
          <h4 className={styles.widgetTitle}>📅 Upcoming Playdates</h4>
          <div className={styles.eventList}>
            {EVENTS.map(e => (
              <div key={e.id} className={styles.eventItem}>
                <div className={styles.eventDate}>
                  <span>{e.day}</span>
                  <strong>{e.date}</strong>
                </div>
                <div>
                  <strong>{e.title}</strong>
                  <span>{e.time} · {e.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className={styles.widget}>
          <h4 className={styles.widgetTitle}>🏷️ Trending Tags</h4>
          <div className={styles.tags}>
            {TAGS.map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>
        </div>

      </aside>
    </div>
  );
}
