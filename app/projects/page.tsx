import styles from './page.module.css'
import PlaceholderImage from '@/components/PlaceholderImage'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Application E-commerce',
      description: 'Une application e-commerce complète avec gestion de panier, paiement et administration.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Stripe'],
    },
    {
      id: 2,
      title: 'Plateforme de Blog',
      description: 'Un système de blog moderne avec authentification et gestion de contenu.',
      technologies: ['Next.js', 'MongoDB', 'NextAuth'],
    },
    {
      id: 3,
      title: 'Dashboard Analytics',
      description: 'Tableau de bord interactif pour visualiser et analyser des données en temps réel.',
      technologies: ['React', 'D3.js', 'Node.js'],
    },
  ]

  return (
    <div className={styles.projectsPage}>
      <div className="container">
        <h1 className="section-title">Mes Projets</h1>
        
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <PlaceholderImage
                  alt={project.title}
                  width={400}
                  height={250}
                  className={styles.image}
                  type="project"
                />
              </div>
              <div className={styles.projectContent}>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className={styles.technologies}>
                  {project.technologies.map((tech, index) => (
                    <span key={index} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

