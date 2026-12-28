const NAME = 'spicecards'

export function load() {
  try {
    const hit = document.cookie.split('; ').find((c) => c.startsWith(NAME + '='))
    return hit ? JSON.parse(decodeURIComponent(hit.slice(NAME.length + 1))) : {}
  } catch {
    return {}
  }
}

export function save(value) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${NAME}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=31536000; Path=/projects/cheffing-flashcards; SameSite=Lax${secure}`
}
