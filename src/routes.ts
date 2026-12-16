const knownPages = new Set(['home', 'about', 'produce', 'promise', 'contact', 'get-in-touch'])

const aliases: Record<string, string> = {
  'about-us': 'about',
  'our-produce': 'produce',
  'our-promise': 'promise',
  getintouch: 'get-in-touch',
}

export function getCurrentPage() {
  const path = window.location.hash.replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '').toLowerCase()
  const page = aliases[path] ?? path
  return knownPages.has(page) ? page : 'home'
}
