import { cars } from '@/app/data/vehicles'
import { packages } from '@/app/data/packages'

const domain = 'https://www.elimoinc.com'

export default function sitemap() {
  const routes = [
    '',
    '/fleet',
    '/packages',
    '/about',
    '/book',
    ...Object.keys(cars).map(slug => `/fleet/${slug}`),
    ...Object.keys(packages).map(slug => `/packages/${slug}`),
  ]

  return routes.map(route => ({
    url: `${domain}${route}`,
  }))
}
