// Singular subdomains are typing shortcuts: send them to the plural site, same path and query.
const TO = {
  'game.wintery.io': 'games.wintery.io',
  'meme.wintery.io': 'memes.wintery.io',
}

export default {
  fetch(request) {
    const url = new URL(request.url)
    const host = TO[url.hostname]
    if (!host) return new Response('Not found', { status: 404 })
    url.hostname = host
    url.protocol = 'https:'
    return Response.redirect(url.toString(), 301)
  },
}
