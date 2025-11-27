'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Navigation.module.css'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Mon Portfolio
        </Link>
        <ul className={styles.navLinks}>
          <li>
            <Link 
              href="/" 
              className={pathname === '/' ? styles.active : ''}
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className={pathname === '/about' ? styles.active : ''}
            >
              À propos
            </Link>
          </li>
          <li>
            <Link 
              href="/projects" 
              className={pathname === '/projects' ? styles.active : ''}
            >
              Projets
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className={pathname === '/contact' ? styles.active : ''}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

