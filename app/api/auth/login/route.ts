import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@balaio.com'
    const adminPassword = process.env.ADMIN_PASSWORD || 'catgrama2024'

    if (email !== adminEmail || password !== adminPassword) {
      return NextResponse.json({ error: 'E-mail ou senha incorretos' }, { status: 401 })
    }

    const token = Buffer.from(`${email}:${Date.now()}:${process.env.AUTH_SECRET || 'secret'}`).toString('base64')

    const response = NextResponse.json({ success: true, email })
    response.cookies.set('catgrama_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return response
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
