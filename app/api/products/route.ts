import { NextResponse } from 'next/server';
import products from '../../../lib/product-data.json';
export function GET() { return NextResponse.json(products); }
