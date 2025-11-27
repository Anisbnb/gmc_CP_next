import styles from './page.module.css'
import PlaceholderImage from '@/components/PlaceholderImage'

export default function About() {
  return (
    <div className={styles.aboutPage}>
      <div className="container">
        <h1 className="section-title">À propos de moi</h1>
        
        <div className={styles.aboutContent}>
          <div className={styles.aboutImage}>
            <PlaceholderImage
              alt="À propos"
              width={400}
              height={400}
              className={styles.image}
              type="about"
            />
          </div>
          
          <div className={styles.aboutText}>
            <h2>Mon parcours</h2>
            <p>
              Passionné par le développement web depuis plusieurs années, j&apos;ai acquis une solide 
              expérience dans la création d&apos;applications web modernes et performantes. Mon objectif 
              est de créer des solutions qui allient esthétique, fonctionnalité et performance.
            </p>
            
            <h3>Formation</h3>
            <p>
              J&apos;ai suivi une formation complète en développement web, me spécialisant dans les 
              technologies modernes comme React, Next.js et TypeScript. Je continue d&apos;apprendre 
              et de me perfectionner chaque jour pour rester à jour avec les dernières tendances.
            </p>
            
            <h3>Philosophie</h3>
            <p>
              Je crois en l&apos;importance du code propre, des bonnes pratiques et de la collaboration. 
              Chaque projet est une opportunité d&apos;apprendre et de créer quelque chose d&apos;unique.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

