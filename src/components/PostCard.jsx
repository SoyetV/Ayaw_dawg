import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Share2, UserPlus, MoreHorizontal } from 'lucide-react';
import styles from './PostCard.module.css';

export default function PostCard({ post }) {
  const [wagged, setWagged] = useState(false);
  const [wagCount, setWagCount] = useState(post.wags);
  const navigate = useNavigate();

  const handleWag = () => {
    setWagged(w => !w);
    setWagCount(c => wagged ? c - 1 : c + 1);
  };

  return (
    <article className={styles.post}>
      <div className={styles.header}>
        <img
          src={post.dog.avatar}
          alt={post.dog.name}
          className={styles.avatar}
          onClick={() => navigate(`/dog/${post.dog.id}`)}
        />
        <div className={styles.meta}>
          <button className={styles.name} onClick={() => navigate(`/dog/${post.dog.id}`)}>
            {post.dog.name}
          </button>
          <span className={styles.sub}>{post.dog.breed} · {post.dog.location}</span>
          <span className={styles.time}>{post.time}</span>
        </div>
        <button className={styles.more}><MoreHorizontal size={18}/></button>
      </div>

      {post.text && <p className={styles.text}>{post.text}</p>}

      {post.images.length > 0 && (
        <div className={`${styles.images} ${post.images.length > 1 ? styles.grid2 : ''}`}>
          {post.images.map((src, i) => (
            <img key={i} src={src} alt="" className={styles.img} />
          ))}
        </div>
      )}

      <div className={styles.stats}>
        <span>🐾 {wagCount} wags</span>
        <span>💬 {post.comments} barks</span>
        <span>🔁 {post.shares} shares</span>
      </div>

      <div className={styles.actions}>
        <button className={`${styles.actionBtn} ${wagged ? styles.wagged : ''}`} onClick={handleWag}>
          <Heart size={16} fill={wagged ? 'currentColor' : 'none'} /> Wag
        </button>
        <button className={styles.actionBtn}><MessageCircle size={16} /> Bark</button>
        <button className={styles.actionBtn}><Share2 size={16} /> Share</button>
        <button className={styles.actionBtn}><UserPlus size={16} /> Connect</button>
      </div>
    </article>
  );
}
