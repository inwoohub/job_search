import styles from './App.module.css'

interface Platform {
  id: number
  name: string
  url: string
  shortLabel: string
  description: string
  colorClass: string
  logoUrl?: string  // png 로고 경로 (없으면 shortLabel 폴백)
}

const PLATFORMS: Platform[] = [
  {
    id: 1,
    name: '자소설닷컴',
    url: 'https://jasoseol.com/recruit',
    shortLabel: 'JS',
    description: '공채 · 대기업 채용',
    colorClass: 'amber',
    logoUrl: '/logos/jaso.jpeg',
  },
  {
    id: 2,
    name: '사람인',
    url: 'https://www.saramin.co.kr/zf_user/jobs/list/job-category',
    shortLabel: 'SR',
    description: '직종별 채용 공고',
    colorClass: 'green',
    logoUrl: '/logos/sa.png',
  },
  {
    id: 3,
    name: '잡코리아',
    url: 'https://www.jobkorea.co.kr/',
    shortLabel: 'JK',
    description: '국내 최대 채용 포털',
    colorClass: 'coral',
    logoUrl: '/logos/jako.png',
  },
  {
    id: 4,
    name: '원티드',
    url: 'https://www.wanted.co.kr/wdlist/518',
    shortLabel: 'WD',
    description: '개발 · 스타트업 채용',
    colorClass: 'purple',
    logoUrl: '/logos/want.jpeg',
  },
  {
    id: 5,
    name: '직행',
    url: 'https://zighang.com/',
    shortLabel: 'ZH',
    description: '맞춤형 채용 정보',
    colorClass: 'blue',
    logoUrl: '/logos/zighang.jpeg',
  },
  {
    id: 6,
    name: '링커리어',
    url: 'https://linkareer.com/',
    shortLabel: 'LK',
    description: '대학생 · 취준생 커리어',
    colorClass: 'green',
    logoUrl: '/logos/linkareer.png',
  },
  {
    id: 7,
    name: '인디스워크',
    url: 'https://inthiswork.com/it',
    shortLabel: 'IN',
    description: 'IT 분야 채용 정보',
    colorClass: 'blue',
    logoUrl: '/logos/inth.png',
  },
]

function PlatformCard({ platform }: { platform: Platform }) {
  const urlDisplay = platform.url
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '')

  const badgeClass = platform.logoUrl
    ? styles.badge_logo
    : styles[`badge_${platform.colorClass}` as keyof typeof styles]

  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
    >
      <div className={`${styles.badge} ${badgeClass}`}>
        {platform.logoUrl ? (
          <img src={platform.logoUrl} alt={platform.name} className={styles.logo} />
        ) : (
          platform.shortLabel
        )}
      </div>
      <div className={styles.info}>
        <p className={styles.name}>{platform.name}</p>
        <p className={styles.url}>{urlDisplay}</p>
        <p className={styles.desc}>{platform.description}</p>
      </div>
      <span className={styles.arrow}>→</span>
    </a>
  )
}

export default function App() {
  return (
    <main className={styles.wrap}>
      <div className={styles.header}>
        <p className={styles.label}>채용 플랫폼</p>
        <h1 className={styles.title}>구직 링크 모음</h1>
        <p className={styles.subtitle}>자주 쓰는 채용 사이트 {PLATFORMS.length}곳</p>
      </div>

      <div className={styles.grid}>
        {PLATFORMS.map((platform) => (
          <PlatformCard key={platform.id} platform={platform} />
        ))}
      </div>

      <p className={styles.footer}>
        <span>{PLATFORMS.length} platforms · {new Date().getFullYear()}</span>
        <span className={styles.madeBy}>made by claude</span>
      </p>
    </main>
  )
}
