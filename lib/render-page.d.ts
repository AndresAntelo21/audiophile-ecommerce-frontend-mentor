declare module '*.js' {
  export function renderPage(path: string[], products: typeof import('../lib/product-data.json')): string;
}
