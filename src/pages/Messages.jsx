import { useState } from 'react';
import { Send, Search } from 'lucide-react';
import { CONVERSATIONS } from '../data/seed';
import styles from './Messages.module.css';

export default function Messages() {
  const [convos, setConvos] = useState(CONVERSATIONS);
  const [active, setActive] = useState(convos[0]);
  const [input,  setInput]  = useState('');

  const send = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    const updated = convos.map(c =>
      c.id === active.id
        ? { ...c, messages: [...c.messages, {from:'me', text:input, time:now}], lastMsg:input }
        : c
    );
    setConvos(updated);
    setActive(updated.find(c => c.id === active.id));
    setInput('');
  };

  return (
    <div className={styles.wrapper}>

      {/* Conversation list */}
      <aside className={styles.sidebar}>
        <div className={styles.sideHead}>
          <h2 className={styles.sideTitle}>Messages</h2>
          <div className={styles.sideSearch}>
            <Search size={14} />
            <input placeholder="Search conversations..." />
          </div>
        </div>
        <div className={styles.convoList}>
          {convos.map(c => (
            <button
              key={c.id}
              className={`${styles.convoItem} ${c.id === active.id ? styles.activeConvo : ''}`}
              onClick={() => setActive(c)}
            >
              <div className={styles.convoAvatarWrap}>
                <img src={c.dog.avatar} alt={c.dog.name} className={styles.convoAvatar} />
                <span className={styles.onlineDot} />
              </div>
              <div className={styles.convoInfo}>
                <div className={styles.convoTop}>
                  <span className={styles.convoName}>{c.dog.name}</span>
                  <span className={styles.convoTime}>{c.time}</span>
                </div>
                <span className={styles.convoPreview}>{c.lastMsg}</span>
              </div>
              {c.unread && <span className={styles.unreadDot} />}
            </button>
          ))}
        </div>
      </aside>

      {/* Chat area */}
      <div className={styles.chat}>
        <div className={styles.chatHead}>
          <img src={active.dog.avatar} alt={active.dog.name} className={styles.chatAvatar} />
          <div>
            <div className={styles.chatName}>{active.dog.name}</div>
            <div className={styles.chatOnline}>🟢 Online</div>
          </div>
          <div className={styles.chatActions}>
            <button>📅 Playdate</button>
            <button>🐾 Profile</button>
          </div>
        </div>

        <div className={styles.messages}>
          {active.messages.map((msg, i) => (
            <div key={i} className={`${styles.msg} ${msg.from === 'me' ? styles.sent : styles.received}`}>
              {msg.from !== 'me' && (
                <img src={active.dog.avatar} alt="" className={styles.msgAvatar} />
              )}
              <div>
                <div className={styles.bubble}>{msg.text}</div>
                <div className={styles.msgTime}>{msg.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.inputArea}>
          <input
            className={styles.chatInput}
            placeholder={`Message ${active.dog.name}... 🐾`}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button className={styles.sendBtn} onClick={send}>
            <Send size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
