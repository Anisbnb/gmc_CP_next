import styles from './page.module.css'
import Link from 'next/link'
import PlaceholderImage from '@/components/PlaceholderImage'

export default function Home() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.profileImage}>
          <PlaceholderImage
            alt="Photo de profil"
            width={200}
            height={200}
            className={styles.image}
            priority
            type="profile"
          />
        </div>
        <h1 className={styles.title}>Bienvenue sur mon Portfolio</h1>
        <p className={styles.subtitle}>
          Développeur Web passionné par la création d&apos;expériences numériques exceptionnelles
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/projects" className={styles.primaryButton}>
            Voir mes projets
          </Link>
          <Link href="/contact" className={styles.secondaryButton}>
            Me contacter
          </Link>
        </div>
      </div>
      
      <section className={styles.skillsSection}>
        <div className="container">
          <h2 className="section-title">Compétences</h2>
          <div className={styles.skillsGrid}>
            <div className={styles.skillCard}>
              <h3>Frontend</h3>
              <p>React, Next.js, TypeScript, HTML5, CSS3</p>
            </div>
            <div className={styles.skillCard}>
              <h3>Backend</h3>
              <p>Node.js, Express, API REST, Bases de données</p>
            </div>
            <div className={styles.skillCard}>
              <h3>Outils</h3>
              <p>Git, Docker, CI/CD, Tests, Déploiement</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

