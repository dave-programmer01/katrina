import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import defaultSong from './assets/ssstik.io_1774227383309.mp3'

// ─── DATA ───────────────────────────────────────────────────────────────────
const LOVE_QUOTES = [
  { text: "You are my today and all of my tomorrows.", author: "Leo Christopher" },
  { text: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
  { text: "I love you not only for what you are, but for what I am when I am with you.", author: "Roy Croft" },
  { text: "You are my sun, my moon, and all of my stars.", author: "E.E. Cummings" },
  { text: "Whatever our souls are made of, his and mine are the same.", author: "Emily Brontë" },
  { text: "If I know what love is, it is because of you.", author: "Hermann Hesse" },
  { text: "I would rather spend one lifetime with you, than face all the ages of this world alone.", author: "J.R.R. Tolkien" },
  { text: "You make me want to be a better version of myself, every single day.", author: "Unknown" },
  { text: "Just when I think that it is impossible to love you any more, you prove me wrong.", author: "Unknown" },
  { text: "You are the poem I never knew how to write and this life is the story I have always wanted to tell.", author: "Tyler Knott" },
  { text: "My heart is and always will be yours.", author: "Jane Austen" },
  { text: "I fell in love with you the way you fall asleep: slowly, and then all at once.", author: "John Green" },
  { text: "You are my favorite notification.", author: "Unknown" },
  { text: "Home is wherever I'm with you.", author: "Edward Sharpe" },
  { text: "Every love story is beautiful, but ours is my favorite.", author: "Unknown" },
  { text: "You are the first and last thing on my mind each day.", author: "Unknown" },
  { text: "With you, I am home.", author: "Unknown" },
  { text: "You had me at hello.", author: "Jerry Maguire" },
  { text: "I choose you. And I'll choose you over and over. Without pause, without a doubt.", author: "Unknown" },
  { text: "You are everything I never knew I always wanted.", author: "Fools Rush In" },
  { text: "I carry your heart with me. I carry it in my heart.", author: "E.E. Cummings" },
  { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
  { text: "You are my person. And I am yours. That's what I know.", author: "Grey's Anatomy" },
  { text: "In your smile I see something more beautiful than the stars.", author: "Beth Revis" },
  { text: "I never want to stop making memories with you.", author: "Pierre Jeanty" },
  { text: "You are the reason I look forward to waking up.", author: "Unknown" },
  { text: "Loving you is the most natural thing in the world.", author: "Unknown" },
  { text: "With you, every moment feels like magic.", author: "Unknown" },
  { text: "You are my calm in every storm.", author: "Unknown" },
  { text: "Being deeply loved by someone gives you strength; loving someone deeply gives you courage.", author: "Lao Tzu" },
  { text: "I look at you and see the rest of my life in front of my eyes.", author: "Unknown" },
]

const MEMORIES = [
  { emoji: '🌹', title: 'The Day We Met', desc: 'The moment everything changed' },
  { emoji: '🌙', title: 'Late Night Talks', desc: 'Hours felt like minutes' },
  { emoji: '☕', title: 'Our Cozy Mornings', desc: 'Coffee & endless smiles' },
  { emoji: '🎵', title: 'Our Song', desc: 'Every note reminds me of you' },
  { emoji: '✨', title: 'Little Moments', desc: 'The ones I treasure most' },
  { emoji: '💌', title: 'Your Messages', desc: 'They make my day every time' },
]

const CARD_EMOJIS = ['💖', '🌹', '🦋', '✨', '🌙', '💫', '🌸', '🎀']

const LOVE_WORDS = [
  { word: 'FOREVER', hint: 'How long I will love you' },
  { word: 'SOULMATE', hint: 'What you are to me' },
  { word: 'HEARTBEAT', hint: 'You make mine race' },
  { word: 'ADORABLE', hint: 'Everything you are' },
  { word: 'CHERISHED', hint: 'How I hold you' },
  { word: 'BEAUTIFUL', hint: 'Inside and out' },
  { word: 'DARLING', hint: 'My favorite word for you' },
  { word: 'RADIANT', hint: 'Your smile' },
]

const FALLING_ITEMS = ['💖', '🌸', '✨', '🦋', '💕', '🌺', '💝', '⭐']

const getDailyQuote = () => {
  const day = new Date().getDate() + new Date().getMonth() * 31
  return LOVE_QUOTES[day % LOVE_QUOTES.length]
}

// ─── HELPER: time format ─────────────────────────────────────────────────────
const fmt = (s) => {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

// ─── PARTICLES ───────────────────────────────────────────────────────────────
function Particles() {
  const petals = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: `${(i * 7.1) % 100}%`,
    delay: `${(i * 1.3) % 8}s`,
    duration: `${8 + (i % 5) * 2}s`,
    emoji: ['🌸', '🌺', '🌹', '✨', '💕', '🍀'][i % 6],
  }))

  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${(i * 0.4) % 5}s`,
    duration: `${2 + (i % 3)}s`,
    size: `${2 + (i % 3)}px`,
  }))

  return (
    <div className="particles" aria-hidden="true">
      {petals.map(p => (
        <span key={p.id} className="petal" style={{
          left: p.left,
          animationDelay: p.delay,
          animationDuration: p.duration,
        }}>{p.emoji}</span>
      ))}
      {stars.map(s => (
        <div key={`star-${s.id}`} className="star-particle" style={{
          left: s.left,
          top: s.top,
          animationDelay: s.delay,
          animationDuration: s.duration,
          width: s.size,
          height: s.size,
        }} />
      ))}
    </div>
  )
}

// ─── MUSIC PLAYER ────────────────────────────────────────────────────────────
function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.75)
  const [songName, setSongName] = useState('Our Song')
  const [hasFile, setHasFile] = useState(true)
  const audioRef = useRef(null)
  const fileRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    // Load the default song on mount
    audio.src = defaultSong
    audio.loop = true
    const onTime = () => setCurrentTime(audio.currentTime)
    const onMeta = () => setDuration(audio.duration)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('ended', () => { audio.currentTime = 0; audio.play() })
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio || !hasFile) return
    if (playing) { audio.pause(); setPlaying(false) }
    else { audio.play().then(() => setPlaying(true)).catch(() => {}) }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const audio = audioRef.current
    audio.src = url
    audio.loop = true
    setSongName(file.name.replace(/\.[^/.]+$/, ''))
    setHasFile(true)
    audio.play().then(() => setPlaying(true)).catch(() => {})
  }

  const seek = (e) => {
    if (!duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    audioRef.current.currentTime = pct * duration
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className="music-player glass-card">
      <audio ref={audioRef} loop />
      <div className={`player-album ${playing ? 'spinning' : ''}`} onClick={togglePlay} title="Click to play/pause">
        <div className="player-album-img" style={{
          background: 'linear-gradient(135deg, #c9184a, #7b2d8b)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '4rem', borderRadius: '50%',
        }}>💿</div>
      </div>
      <div className="player-song-title">{songName}</div>
      <div className="player-artist">Our Soundtrack ♪</div>

      <div className="player-controls">
        <button className="player-btn" title="Restart" onClick={() => { audioRef.current.currentTime = 0 }}>⏮</button>
        <button className="play-btn" id="play-pause-btn" onClick={togglePlay} title={playing ? 'Pause' : 'Play'}>
          {playing ? '⏸' : '▶'}
        </button>
        <button className="player-btn" title="Loop is always on">🔁</button>
      </div>

      <div className="player-progress">
        <div className="progress-bar" onClick={seek} role="slider" aria-valuenow={progress}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="progress-times">
          <span>{fmt(currentTime)}</span>
          <span>{duration ? fmt(duration) : '∞'}</span>
        </div>
      </div>

      <div className="volume-row">
        <span>🔈</span>
        <input
          className="volume-slider"
          type="range" min="0" max="1" step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label="Volume"
        />
        <span>🔊</span>
      </div>

      {!hasFile && (
        <div className="upload-hint">
          <div>Upload your special song 🎵</div>
          <label className="upload-label" htmlFor="music-upload" id="upload-music-label">
            🎵 Choose MP3
          </label>
          <input
            id="music-upload"
            type="file"
            accept="audio/*"
            ref={fileRef}
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>
      )}
      {hasFile && (
        <div className="upload-hint">
          <label className="upload-label" htmlFor="music-upload">🔄 Change Song</label>
          <input
            id="music-upload"
            type="file"
            accept="audio/*"
            ref={fileRef}
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>
      )}
    </div>
  )
}

// ─── DAILY QUOTE ─────────────────────────────────────────────────────────────
function DailyQuote() {
  const today = new Date()
  const [quoteIdx, setQuoteIdx] = useState(today.getDate() % LOVE_QUOTES.length)
  const [transitioning, setTransitioning] = useState(false)

  const changeQuote = (dir) => {
    setTransitioning(true)
    setTimeout(() => {
      setQuoteIdx(i => (i + dir + LOVE_QUOTES.length) % LOVE_QUOTES.length)
      setTransitioning(false)
    }, 300)
  }

  const quote = LOVE_QUOTES[quoteIdx]
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="quote-section">
      <div className="quote-card glass-card">
        <div className="quote-date">{dateStr}</div>
        <span className="quote-icon">💌</span>
        <p className={`quote-text ${transitioning ? 'transitioning' : ''}`}>
          "{quote.text}"
        </p>
        <p className={`quote-author ${transitioning ? 'transitioning' : ''}`}>— {quote.author}</p>
        <div className="quote-actions">
          <button className="btn btn-secondary" onClick={() => changeQuote(-1)} id="prev-quote">← Previous</button>
          <button className="btn btn-primary" onClick={() => changeQuote(1)} id="next-quote">Next Quote →</button>
        </div>
      </div>
    </div>
  )
}

// ─── MEMORY MATCH GAME ───────────────────────────────────────────────────────
function MemoryMatchGame() {
  const makeCards = () => {
    const deck = [...CARD_EMOJIS, ...CARD_EMOJIS]
      .map((e, id) => ({ id, emoji: e, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5)
    return deck
  }

  const [cards, setCards] = useState(makeCards)
  const [flipped, setFlipped] = useState([])
  const [moves, setMoves] = useState(0)
  const [msg, setMsg] = useState('')
  const checking = useRef(false)

  const flip = (idx) => {
    if (checking.current) return
    const card = cards[idx]
    if (card.flipped || card.matched || flipped.length === 2) return
    const newCards = cards.map((c, i) => i === idx ? { ...c, flipped: true } : c)
    setCards(newCards)
    const newFlipped = [...flipped, idx]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      checking.current = true
      setMoves(m => m + 1)
      const [a, b] = newFlipped
      if (newCards[a].emoji === newCards[b].emoji) {
        setTimeout(() => {
          setCards(c => c.map((card, i) => (i === a || i === b) ? { ...card, matched: true } : card))
          setFlipped([])
          checking.current = false
          const matched = newCards.filter(c => c.matched).length + 2
          if (matched === newCards.length) setMsg('You matched them all! 💖')
          else setMsg('A perfect match! 💕')
          setTimeout(() => setMsg(''), 1800)
        }, 400)
      } else {
        setTimeout(() => {
          setCards(c => c.map((card, i) => (i === a || i === b) ? { ...card, flipped: false } : card))
          setFlipped([])
          checking.current = false
        }, 800)
      }
    }
  }

  const reset = () => { setCards(makeCards()); setFlipped([]); setMoves(0); setMsg('') }

  return (
    <div>
      <div className="game-msg">{msg || `Moves: ${moves} 💝`}</div>
      <div className="memory-game-grid" id="memory-game-grid">
        {cards.map((card, i) => (
          <button
            key={`${card.id}-${i}`}
            className={`memory-game-card ${card.flipped || card.matched ? 'flipped' : ''}`}
            onClick={() => flip(i)}
            aria-label={`Card ${i + 1}`}
          >
            <div className="memory-game-card-inner">
              <div className="card-front">💗</div>
              <div className="card-back">{card.emoji}</div>
            </div>
          </button>
        ))}
      </div>
      <button className="btn btn-secondary" style={{ marginTop: '1rem' }} onClick={reset} id="reset-memory">Shuffle 🔀</button>
    </div>
  )
}

// ─── HEART CATCH GAME ────────────────────────────────────────────────────────
function HeartCatchGame() {
  const [score, setScore] = useState(0)
  const [items, setItems] = useState([])
  const [catcherX, setCatcherX] = useState(50)
  const [active, setActive] = useState(false)
  const gameRef = useRef(null)
  const itemsRef = useRef([])
  const scoreRef = useRef(0)
  const frameRef = useRef(null)
  const spawnRef = useRef(null)

  const startGame = () => {
    setScore(0); scoreRef.current = 0
    setItems([]); itemsRef.current = []
    setActive(true)
  }

  useEffect(() => {
    if (!active) return
    let id = 0

    const spawn = () => {
      const newItem = {
        id: id++,
        x: 5 + Math.random() * 90,
        y: 0,
        emoji: FALLING_ITEMS[Math.floor(Math.random() * FALLING_ITEMS.length)],
        speed: 0.35 + Math.random() * 0.3,
      }
      itemsRef.current = [...itemsRef.current, newItem]
      spawnRef.current = setTimeout(spawn, 700 + Math.random() * 400)
    }
    spawnRef.current = setTimeout(spawn, 300)

    const tick = () => {
      const game = gameRef.current
      if (!game) return
      const h = game.clientHeight
      itemsRef.current = itemsRef.current
        .map(it => ({ ...it, y: it.y + it.speed * 2 }))
        .filter(it => {
          if (it.y >= 90) {
            const catcher = catcherRef.current
            if (Math.abs(it.x - catcher) < 7) {
              scoreRef.current += 1
              setScore(scoreRef.current)
            }
            return false
          }
          return true
        })
      setItems([...itemsRef.current])
      frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)

    return () => {
      clearTimeout(spawnRef.current)
      cancelAnimationFrame(frameRef.current)
    }
  }, [active])

  const catcherRef = useRef(50)

  const handleMove = useCallback((e) => {
    if (!gameRef.current || !active) return
    const rect = gameRef.current.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const pct = ((clientX - rect.left) / rect.width) * 100
    const clamped = Math.max(3, Math.min(97, pct))
    setCatcherX(clamped)
    catcherRef.current = clamped
  }, [active])

  return (
    <div>
      <div className="game-msg">Score: {score} 💖</div>
      {!active ? (
        <button className="btn btn-primary" onClick={startGame} id="start-catch-game">Start Catching! 🎮</button>
      ) : (
        <button className="btn btn-secondary" onClick={() => setActive(false)} id="stop-catch-game">Stop</button>
      )}
      <div
        className="catch-game"
        ref={gameRef}
        onMouseMove={handleMove}
        onTouchMove={handleMove}
        id="catch-game-area"
        style={{ marginTop: '1rem', cursor: active ? 'none' : 'default' }}
      >
        <div className="catch-score">catch the love! ✨</div>
        {items.map(it => (
          <div key={it.id} className="falling-item" style={{ left: `${it.x}%`, top: `${it.y}%` }}>
            {it.emoji}
          </div>
        ))}
        <div className="catcher" style={{ left: `${catcherX}%` }} />
      </div>
    </div>
  )
}

// ─── WORD GAME ───────────────────────────────────────────────────────────────
function WordGame() {
  const pick = () => LOVE_WORDS[Math.floor(Math.random() * LOVE_WORDS.length)]
  const [current, setCurrent] = useState(pick)
  const [guessed, setGuessed] = useState([])
  const [lives, setLives] = useState(6)
  const [msg, setMsg] = useState('')

  const wrong = guessed.filter(l => !current.word.includes(l)).length
  const livesLeft = 6 - wrong
  const won = [...current.word].every(l => guessed.includes(l))
  const lost = livesLeft <= 0

  const guess = (letter) => {
    if (guessed.includes(letter) || won || lost) return
    const next = [...guessed, letter]
    setGuessed(next)
    if (!current.word.includes(letter)) {
      const newLives = 6 - next.filter(l => !current.word.includes(l)).length
      if (newLives <= 0) setMsg("You'll get it next time! 💕")
    } else {
      const allGuessed = [...current.word].every(l => next.includes(l))
      if (allGuessed) setMsg("You got it! You're amazing! 🎉")
    }
  }

  const reset = () => {
    setCurrent(pick())
    setGuessed([])
    setLives(6)
    setMsg('')
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

  return (
    <div className="word-game">
      <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem', fontStyle: 'italic' }}>
        Hint: {current.hint}
      </div>
      <div className="heart-lives">
        {Array(6).fill('💗').map((h, i) => (
          <span key={i} style={{ opacity: i < livesLeft ? 1 : 0.2, transition: 'opacity 0.3s' }}>{h}</span>
        ))}
      </div>
      <div className="word-display">
        {[...current.word].map((letter, i) => (
          <span key={i} className={`word-letter ${guessed.includes(letter) ? 'revealed' : ''}`}>
            {guessed.includes(letter) ? letter : '_'}
          </span>
        ))}
      </div>
      <div className="game-msg">{msg}</div>
      <div className="word-keyboard" id="word-game-keyboard">
        {alphabet.map(l => {
          const isGuessed = guessed.includes(l)
          const isCorrect = isGuessed && current.word.includes(l)
          const isWrong = isGuessed && !current.word.includes(l)
          return (
            <button
              key={l}
              className={`key-btn ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
              disabled={isGuessed || won || lost}
              onClick={() => guess(l)}
              id={`key-${l}`}
            >{l}</button>
          )
        })}
      </div>
      {(won || lost) && (
        <button className="btn btn-primary" onClick={reset} id="reset-word-game" style={{ marginTop: '0.5rem' }}>
          {won ? '🎉 Play Again' : '💕 Try Again'}
        </button>
      )}
    </div>
  )
}

// ─── COUNTDOWN ───────────────────────────────────────────────────────────────
function Countdown() {
  const [since, setSince] = useState({ days: 0, hours: 0, mins: 0, secs: 0 })
  const [anniversary, setAnniversary] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('katrina_anniversary')
    if (saved) setAnniversary(saved)
  }, [])

  useEffect(() => {
    if (!anniversary) return
    const calc = () => {
      const start = new Date(anniversary)
      const now = new Date()
      const diff = now - start
      if (diff < 0) { setSince({ days: 0, hours: 0, mins: 0, secs: 0 }); return }
      setSince({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const t = setInterval(calc, 1000)
    return () => clearInterval(t)
  }, [anniversary])

  const handleDate = (e) => {
    setAnniversary(e.target.value)
    localStorage.setItem('katrina_anniversary', e.target.value)
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="countdown-grid">
        {[['days', '💛'], ['hours', '💜'], ['mins', '💖'], ['secs', '💙']].map(([key, emoji]) => (
          <div className="countdown-item glass-card" key={key} style={{ padding: '1rem 0.5rem' }}>
            <span className="countdown-num">{since[key].toString().padStart(2, '0')}</span>
            <span className="countdown-label">{key}</span>
            <div style={{ fontSize: '1.2rem', marginTop: '0.3rem' }}>{emoji}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '1.5rem' }}>
        <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '0.5rem' }}>
          Set your special date 💕
        </label>
        <input
          type="date"
          value={anniversary}
          onChange={handleDate}
          id="anniversary-date"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '12px',
            padding: '0.6rem 1rem',
            color: 'white',
            fontFamily: 'Lato, sans-serif',
            fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        />
      </div>
    </div>
  )
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [clickHearts, setClickHearts] = useState([])
  const [eggCount, setEggCount] = useState(0)
  const [eggMsg, setEggMsg] = useState('')
  const [showEgg, setShowEgg] = useState(false)
  const [activeGame, setActiveGame] = useState('memory')
  const [ripples, setRipples] = useState([])
  const eggTimeoutRef = useRef(null)

  const EGG_MESSAGES = [
    '🌸 You found a secret! Katrina is so special! 🌸',
    '💫 Another secret! You are absolutely magical! 💫',
    '🦋 You are the most beautiful person in his world! 🦋',
    '💖 Secret #4! His heart beats for you, Katrina! 💖',
    '✨ You are his dream come true! ✨',
  ]

  // Click hearts effect
  const handleClick = useCallback((e) => {
    const heart = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      emoji: ['💖', '💕', '💗', '💓', '🌸', '✨'][Math.floor(Math.random() * 6)],
    }
    setClickHearts(prev => [...prev.slice(-10), heart])

    // ripple
    const ripple = { id: heart.id, x: e.clientX, y: e.clientY }
    setRipples(prev => [...prev.slice(-5), ripple])

    // easter egg easter egg by clicking logo 5 times
    if (e.target.closest('.nav-logo')) {
      setEggCount(c => {
        const next = c + 1
        if (next % 5 === 0) {
          const msg = EGG_MESSAGES[Math.floor((next / 5 - 1) % EGG_MESSAGES.length)]
          setEggMsg(msg)
          setShowEgg(true)
          clearTimeout(eggTimeoutRef.current)
          eggTimeoutRef.current = setTimeout(() => setShowEgg(false), 3000)
        }
        return next
      })
    }

    setTimeout(() => setClickHearts(prev => prev.filter(h => h.id !== heart.id)), 900)
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== ripple.id)), 800)
  }, [])

  // Heartbeat visualizer bars tied to audio
  const [bars, setBars] = useState(Array(20).fill(10))
  useEffect(() => {
    const t = setInterval(() => {
      setBars(Array(20).fill(0).map(() => 8 + Math.random() * 52))
    }, 120)
    return () => clearInterval(t)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app" onClick={handleClick}>
      {/* Background */}
      <div className="bg-canvas" aria-hidden="true" />
      <Particles />

      {/* Click hearts */}
      {clickHearts.map(h => (
        <div key={h.id} className="click-heart" style={{ left: h.x - 14, top: h.y - 14 }}>{h.emoji}</div>
      ))}

      {/* Ripples */}
      <div className="ripple-container">
        {ripples.map(r => (
          <div key={r.id} className="ripple-circle" style={{
            left: r.x - 5, top: r.y - 5,
          }} />
        ))}
      </div>

      {/* Easter egg banner */}
      <div className={`egg-banner ${showEgg ? 'show' : ''}`} aria-live="polite">{eggMsg}</div>

      {/* NAV */}
      <nav>
        <div className="nav-logo" id="nav-logo" onClick={() => scrollTo('hero')}>For Katrina 💗</div>
        <ul className="nav-links">
          <li><a onClick={() => scrollTo('music-section')}>Music</a></li>
          <li><a onClick={() => scrollTo('quote-section')}>Quotes</a></li>
          <li><a onClick={() => scrollTo('games-section')}>Games</a></li>
          <li><a onClick={() => scrollTo('letter-section')}>Letter</a></li>
          <li><a onClick={() => scrollTo('countdown-section')}>Time</a></li>
        </ul>
      </nav>

      <div className="content">
        {/* ══ HERO ══ */}
        <section id="hero" className="hero">
          <div className="hero-eyebrow">A little something made just for you, Katrina</div>
          <h1 className="hero-title">Hey, Katrina 💗</h1>
          <p className="hero-subtitle">I made this just for you  because you deserve something special</p>
          <div className="hero-heart" role="img" aria-label="Beating heart" onClick={(e) => {
            e.stopPropagation()
            const hearts = Array(8).fill(0).map((_, i) => ({
              id: Date.now() + i,
              x: e.clientX + (Math.random() - 0.5) * 80,
              y: e.clientY + (Math.random() - 0.5) * 80,
              emoji: ['💖', '💕', '💗', '💓', '🌸', '✨', '🦋'][i],
            }))
            setClickHearts(prev => [...prev, ...hearts])
            hearts.forEach(h => setTimeout(() => setClickHearts(p => p.filter(c => c.id !== h.id)), 900))
          }}>💖</div>
          <div className="hero-cta">
            <button className="btn btn-primary" onClick={() => scrollTo('music-section')} id="hero-music-btn">🎵 Our Song</button>
            <button className="btn btn-secondary" onClick={() => scrollTo('quote-section')} id="hero-quote-btn">💌 Today's Quote</button>
          </div>
          {/* Heartbeat visualizer */}
          <div className="heartbeat-bar" aria-hidden="true">
            {bars.map((h, i) => (
              <div key={i} className="heartbeat-bar-item" style={{ height: `${h}%` }} />
            ))}
          </div>
        </section>

        {/* ══ MUSIC ══ */}
        <section id="music-section" style={{ maxWidth: '600px', margin: '0 auto', padding: '5rem 1.5rem' }}>
          <div className="section-header">
            <span className="section-eyebrow">Always playing, just for you</span>
            <h2 className="section-title">Our Soundtrack</h2>
          </div>
          <MusicPlayer />
        </section>

        {/* ══ QUOTE ══ */}
        <section id="quote-section" style={{ padding: '5rem 1.5rem' }}>
          <div className="section-header">
            <span className="section-eyebrow">A new reason to smile</span>
            <h2 className="section-title">Daily Love Quote</h2>
          </div>
          <DailyQuote />
        </section>

        {/* ══ MEMORIES ══ */}
        <section id="memories-section" style={{ padding: '5rem 1.5rem', maxWidth: '900px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">Moments I hold dear</span>
            <h2 className="section-title">Our Little World</h2>
          </div>
          <div className="memory-grid">
            {MEMORIES.map((m, i) => (
              <div key={i} className="memory-card" style={{ animationDelay: `${i * 0.12}s` }}>
                <div className="memory-card-inner">
                  <div className="memory-emoji">{m.emoji}</div>
                  <div className="memory-title">{m.title}</div>
                  <div className="memory-desc">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ HIDDEN GAMES ══ */}
        <section id="games-section" style={{ padding: '5rem 1.5rem', maxWidth: '700px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">✨ hidden just for you ✨</span>
            <h2 className="section-title">Secret Hideout 🎮</h2>
          </div>
          <div className="game-trigger">
            <span>💗</span>
            <span>click the logo 5 times for a secret surprise</span>
            <span>💗</span>
          </div>
          <div className="game-section glass-card">
            <div className="game-tabs">
              {[
                { id: 'memory', label: '💝 Match Cards' },
                { id: 'catch', label: '🌸 Catch Hearts' },
                { id: 'word', label: '💌 Love Words' },
              ].map(tab => (
                <button
                  key={tab.id}
                  className={`game-tab ${activeGame === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveGame(tab.id)}
                  id={`tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            {activeGame === 'memory' && <MemoryMatchGame />}
            {activeGame === 'catch' && <HeartCatchGame />}
            {activeGame === 'word' && <WordGame />}
          </div>
        </section>

        {/* ══ LOVE LETTER ══ */}
        <section id="letter-section" style={{ padding: '5rem 1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-eyebrow">Straight from the heart</span>
            <h2 className="section-title">A Letter For You</h2>
          </div>
          <div className="letter-section">
            <div className="glass-card letter-card">
              <p className="letter-body">{`Hey Katrina,

I know this is a little unconventional building an entire website to say this  but I think you deserve something that goes beyond a simple text message.

Honestly, I've been thinking about this for a while. There's something about you that I can't stop thinking about. The way you carry yourself, the way you make even the ordinary feel interesting, the way you make me want to be a better version of myself.

I haven't had the courage to just say it outright, so here I am, hiding it in a love letter on a website  very smooth, I know. 😅

Katrina, I really, really like you.

I'd love the chance to take you somewhere nice and just spend more time getting to know you. No pressure at all  but if you're open to it...

Would you be my girlfriend? 💗

Whatever you say, I hope this at least made you smile today.

Hopefully yours,`}</p>
              <div className="letter-sig">Your biggest admirer 💗</div>
            </div>
          </div>
        </section>

        {/* ══ COUNTDOWN ══ */}
        <section id="countdown-section" style={{ padding: '5rem 1.5rem', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <div className="section-header">
            <span className="section-eyebrow">Counting the moments</span>
            <h2 className="section-title">Our Timer 💫</h2>
          </div>
          <Countdown />
        </section>

        {/* ══ FOOTER ══ */}
        <footer className="footer">
          Made with 💖 for Katrina — I hope this made you smile 🌸
        </footer>
      </div>
    </div>
  )
}
