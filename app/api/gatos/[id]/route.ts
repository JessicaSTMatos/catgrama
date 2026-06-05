import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { INITIAL_CATS } from '@/lib/data'
import type { Cat } from '@/types'

const DATA_FILE = path.join(process.cwd(), 'data', 'cats.json')

function readCats(): Cat[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8')
      return JSON.parse(raw) as Cat[]
    }
  } catch {}
  return INITIAL_CATS
}

function writeCats(cats: Cat[]) {
  const dir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(DATA_FILE, JSON.stringify(cats, null, 2), 'utf-8')
}

function isAuthorized(req: NextRequest): boolean {
  const session = req.cookies.get('catgrama_session')
  return !!session?.value
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const cats = readCats()
  const cat = cats.find((c) => c.id === params.id)
  if (!cat) return NextResponse.json({ error: 'Gato não encontrado' }, { status: 404 })
  return NextResponse.json(cat)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const cats = readCats()
    const idx = cats.findIndex((c) => c.id === params.id)
    if (idx === -1) return NextResponse.json({ error: 'Gato não encontrado' }, { status: 404 })

    const updated: Cat = {
      ...cats[idx],
      ...body,
      id: params.id,
      updatedAt: new Date().toISOString().split('T')[0],
    }

    cats[idx] = updated
    writeCats(cats)

    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Erro ao atualizar gatinho' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const cats = readCats()
  const filtered = cats.filter((c) => c.id !== params.id)
  if (filtered.length === cats.length) {
    return NextResponse.json({ error: 'Gato não encontrado' }, { status: 404 })
  }

  writeCats(filtered)
  return NextResponse.json({ success: true })
}
