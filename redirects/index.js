// Typing shortcuts: singular subdomains go to the plural site and www to the bare domain, same path and query.
const TO = {
  'game.wintery.io': 'games.wintery.io',
  'meme.wintery.io': 'memes.wintery.io',
  'www.wintery.io': 'wintery.io',
}

export default {
  fetch(request) {
    const url = new URL(request.url)
    const host = TO[url.hostname]
    if (!host) return new Response('Not found', { status: 404 })
    url.hostname = host
    url.protocol = 'https:'
    // Permanent, but browsers keep it for one day only, so a change reaches them by tomorrow.
    return new Response(null, { status: 301, headers: { location: url.toString(), 'cache-control': 'public, max-age=86400' } })
  },
}
