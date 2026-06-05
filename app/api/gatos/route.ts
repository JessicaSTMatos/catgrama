import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'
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

export async function GET() {
  const cats = readCats()
  return NextResponse.json(cats)
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const cats = readCats()

    const now = new Date().toISOString().split('T')[0]
    const newCat: Cat = {
      ...body,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    }

    cats.push(newCat)
    writeCats(cats)

    return NextResponse.json(newCat, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Erro ao criar gatinho' }, { status: 500 })
  }
}
