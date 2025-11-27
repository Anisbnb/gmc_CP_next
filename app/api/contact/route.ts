import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validation basique
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      )
    }

    // Ici, vous pouvez ajouter la logique pour envoyer l'email
    // Par exemple, avec un service comme SendGrid, Resend, ou Nodemailer
    
    // Pour l'instant, on simule juste une réponse réussie
    console.log('Message reçu:', { name, email, subject, message })

    return NextResponse.json(
      { message: 'Message envoyé avec succès!' },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de l\'envoi du message' },
      { status: 500 }
    )
  }
}

