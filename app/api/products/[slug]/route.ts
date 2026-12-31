import { NextResponse } from 'next/server';
import { getProduct } from '../../../../lib/catalog';
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? NextResponse.json(product) : NextResponse.json({ message: 'Product not found' }, { status: 404 });
}
