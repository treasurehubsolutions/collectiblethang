import { NextResponse } from 'next/server'
import { getAdminClient } from '../../../lib/supabase'
import { isAdmin } from '../../../lib/adminAuth'

// Securite (2026-12-04) : seules les vraies images sont acceptees (type + signature des octets),
// 8 Mo max, extension imposee par le type reel (jamais celle du nom de fichier envoye).
// SVG et HTML refuses : le bucket product-images est public, un fichier actif y serait servi tel quel.
const MAX_BYTES = 8 * 1024 * 1024
const TYPES = {
  'image/jpeg': { ext: 'jpg', sig: b => b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF },
  'image/png': { ext: 'png', sig: b => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47 },
  'image/gif': { ext: 'gif', sig: b => b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38 },
  'image/webp': { ext: 'webp', sig: b => b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP' },
  'image/avif': { ext: 'avif', sig: b => b.toString('ascii', 4, 8) === 'ftyp' && /^avi[fs]$/.test(b.toString('ascii', 8, 12)) },
}

export async function POST(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const formData = await req.formData()
    const file = formData.get('file')
    if (!file || typeof file.arrayBuffer !== 'function') return NextResponse.json({ error: 'No file' }, { status: 400 })
    const type = TYPES[file.type]
    if (!type) return NextResponse.json({ error: 'Format refuse (' + (file.type || 'inconnu') + ') : JPG, PNG, WEBP, GIF ou AVIF seulement' }, { status: 415 })
    if (file.size > MAX_BYTES) return NextResponse.json({ error: 'Image trop lourde (max 8 Mo)' }, { status: 413 })
    const buffer = Buffer.from(await file.arrayBuffer())
    if (buffer.length < 12 || buffer.length > MAX_BYTES || !type.sig(buffer)) {
      return NextResponse.json({ error: 'Le contenu du fichier ne correspond pas a une image ' + type.ext.toUpperCase() }, { status: 415 })
    }
    const name = `${Date.now()}-${Math.random().toString(36).slice(2)}.${type.ext}`
    const supabase = getAdminClient()
    const { error } = await supabase.storage.from('product-images').upload(name, buffer, { contentType: file.type })
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    const { data } = supabase.storage.from('product-images').getPublicUrl(name)
    return NextResponse.json({ url: data.publicUrl })
  } catch(e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
