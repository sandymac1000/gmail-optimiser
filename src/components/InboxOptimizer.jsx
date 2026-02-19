'use client'

import { useState, useEffect } from 'react'
import { INBOX_STATS, CATEGORIES, TAG_STYLES } from '@/app/data'
import styles from './InboxOptimizer.module.css'

function StatCard({ label, value, accent }) {
  return (
    <div className={styles.statCard} style={{ '--accent': accent }}>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}

function CategoryCard({ item, isOpen, onToggle }) {
  const [checked, setChecked] = useState(false)
  const tag = TAG_STYLES[item.tagColor]

  return (
    <div
      className={`${styles.card} ${isOpen ? styles.cardOpen : ''} ${checked ? styles.cardDone : ''}`}
      style={{ '--card-accent': tag.color }}
    >
      <div className={styles.cardHeader} onClick={onToggle}>
        <div className={styles.cardLeft}>
          <button
            className={`${styles.checkbox} ${checked ? styles.checkboxChecked : ''}`}
            onClick={e => { e.stopPropagation(); setChecked(v => !v) }}
            aria-label={checked ? 'Mark incomplete' : 'Mark complete'}
            style={{ '--cb-color': tag.color }}
          >
            {checked && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
          <span className={styles.cardEmoji}>{item.emoji}</span>
          <div className={styles.cardMeta}>
            <span className={`${styles.cardLabel} ${checked ? styles.cardLabelDone : ''}`}>
              {item.label}
            </span>
            <span className={styles.cardVolume}>{item.volume}</span>
          </div>
        </div>
        <div className={styles.cardRight}>
          <span
            className={styles.tag}
            style={{ color: tag.color, background: tag.bg, border: `1px solid ${tag.border}` }}
          >
            {item.tag}
          </span>
          <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>

      <div className={`${styles.cardBody} ${isOpen ? styles.cardBodyOpen : ''}`}>
        <p className={styles.summary}>{item.summary}</p>

        <div className={styles.section}>
          <div className={styles.sectionLabel}>What I found</div>
          <ul className={styles.found}>
            {item.found.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionLabel}>Recommended action</div>
          <p className={styles.actionText}>{item.action}</p>
        </div>

        <div className={styles.tipBox} style={{ borderColor: tag.border, background: tag.bg }}>
          <div className={styles.tipLabel} style={{ color: tag.color }}>{item.tipLabel}</div>
          <pre className={styles.tipCode}>{item.gmailTip}</pre>
        </div>
      </div>
    </div>
  )
}

export default function InboxOptimizer() {
  const [openId, setOpenId] = useState(null)
  const [checked, setChecked] = useState({})
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const doneCount = Object.values(checked).filter(Boolean).length
  const pct = Math.round((doneCount / CATEGORIES.length) * 100)

  const toggle = id => setOpenId(prev => prev === id ? null : id)

  return (
    <div className={styles.page}>
      {/* Background grain */}
      <div className={styles.grain} aria-hidden />

      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.pill}>Gmail Analysis</div>
          <h1 className={styles.title}>Inbox Optimizer</h1>
          <p className={styles.subtitle}>
            Based on a live scan of{' '}
            <span className={styles.email}>sandy.mckinnon@gmail.com</span>
          </p>
        </header>

        {/* Stats */}
        <div className={styles.stats}>
          <StatCard
            label="Total Messages"
            value={INBOX_STATS.totalMessages.toLocaleString()}
            accent="var(--indigo)"
          />
          <StatCard
            label="Total Threads"
            value={INBOX_STATS.totalThreads.toLocaleString()}
            accent="var(--amber)"
          />
          <StatCard
            label="Unread in Inbox"
            value={INBOX_STATS.unreadInbox.toLocaleString()}
            accent="var(--rose)"
          />
        </div>

        {/* Progress */}
        <div className={styles.progress}>
          <div className={styles.progressHeader}>
            <span>Cleanup progress</span>
            <span className={styles.progressCount}>
              {doneCount} / {CATEGORIES.length} complete
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: mounted ? `${pct}%` : '0%' }}
            />
          </div>
        </div>

        {/* Cards */}
        <div className={styles.cards}>
          {CATEGORIES.map(item => (
            <CategoryCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </div>

        <footer className={styles.footer}>
          Generated by Claude · Click any card to expand · Check off as you go
        </footer>
      </div>
    </div>
  )
}
