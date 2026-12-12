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
    return Response.redirect(url.toString(), 301)
  },
}
