import Image from 'next/image'

interface PlaceholderImageProps {
  width: number
  height: number
  alt: string
  className?: string
  priority?: boolean
  type?: 'profile' | 'project' | 'about'
}

export default function PlaceholderImage({
  width,
  height,
  alt,
  className,
  priority = false,
  type = 'project',
}: PlaceholderImageProps) {
  // Génère un SVG placeholder selon le type
  const getPlaceholderSVG = () => {
    if (type === 'profile') {
      const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="#667eea"/>
        <circle cx="${width/2}" cy="${width/2.5}" r="${width/6.5}" fill="white" opacity="0.8"/>
        <path d="M ${width*0.25} ${height*0.75} Q ${width/2} ${height*0.6} ${width*0.75} ${height*0.75} L ${width*0.75} ${height} L ${width*0.25} ${height} Z" fill="white" opacity="0.8"/>
      </svg>`
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    }
    
    if (type === 'about') {
      const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="#764ba2"/>
        <rect x="${width*0.1}" y="${height*0.1}" width="${width*0.8}" height="${height*0.8}" fill="white" opacity="0.2"/>
        <text x="${width/2}" y="${height/2}" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">À propos</text>
      </svg>`
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    }
    
    // Type project par défaut
    const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#grad)"/>
      <rect x="${width*0.1}" y="${height*0.1}" width="${width*0.8}" height="${height*0.3}" fill="white" opacity="0.3"/>
      <rect x="${width*0.1}" y="${height*0.5}" width="${width*0.6}" height="${height*0.15}" fill="white" opacity="0.3"/>
      <rect x="${width*0.1}" y="${height*0.7}" width="${width*0.4}" height="${height*0.15}" fill="white" opacity="0.3"/>
    </svg>`
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  }

  return (
    <Image
      src={getPlaceholderSVG()}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  )
}

