import { NextResponse } from 'next/server'
import { getProducts, getCategories } from '../../../lib/products'

export const dynamic = 'force-dynamic'

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const action = searchParams.get('action')
  
  if (action === 'categories') {
    const categories = await getCategories()
    return NextResponse.json({ categories })
  }
  
  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || ''
  // Bornes : evite perPage=1000000 (lecture de tout le catalogue) et NaN/negatifs
  const page = Math.min(Math.max(parseInt(searchParams.get('page')) || 1, 1), 1000)
  const perPage = Math.min(Math.max(parseInt(searchParams.get('perPage')) || 36, 1), 100)
  
  const result = await getProducts({ category, search, sort, page, perPage })
  return NextResponse.json(result)
}
