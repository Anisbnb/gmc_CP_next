'use client'

import { useState, FormEvent } from 'react'
import styles from './page.module.css'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('Message envoyé avec succès!')
        e.currentTarget.reset()
      } else {
        setStatus('error')
        setMessage(result.error || 'Une erreur est survenue')
      }
    } catch (error) {
      setStatus('error')
      setMessage('Une erreur est survenue lors de l\'envoi')
    }
  }

  return (
    <div className={styles.contactPage}>
      <div className="container">
        <h1 className="section-title">Contactez-moi</h1>
        
        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <h2>Informations de contact</h2>
            <div className={styles.infoItem}>
              <h3>Email</h3>
              <p>contact@portfolio.dev</p>
            </div>
            <div className={styles.infoItem}>
              <h3>Téléphone</h3>
              <p>+33 6 12 34 56 78</p>
            </div>
            <div className={styles.infoItem}>
              <h3>Localisation</h3>
              <p>Paris, France</p>
            </div>
            <div className={styles.socialLinks}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            </div>
          </div>
          
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Nom</label>
              <input type="text" id="name" name="name" required />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="subject">Sujet</label>
              <input type="text" id="subject" name="subject" required />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows={6} 
                required
              ></textarea>
            </div>
            
            {message && (
              <div className={status === 'success' ? styles.successMessage : styles.errorMessage}>
                {message}
              </div>
            )}
            
            <button 
              type="submit" 
              className={styles.submitButton}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
