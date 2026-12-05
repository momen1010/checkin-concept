/** Order codes and phone hashing.
 *  Codes come from the crypto RNG (not Math.random) and skip look-alike characters,
 *  so they are hard to guess and easy to read out loud. */

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no O/0/I/1

export function newOrderCode(length = 8) {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  let out = ''
  for (let i = 0; i < length; i += 1) out += ALPHABET[bytes[i] % ALPHABET.length]
  return out
}

/** Same shape the server checks: sha256 of the phone's last 10 digits. */
export async function phoneHash(phone) {
  const digits = String(phone || '').replace(/\D/g, '').slice(-10)
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(digits))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function randomToken(bytes = 32) {
  const arr = new Uint8Array(bytes)
  crypto.getRandomValues(arr)
  return [...arr].map((b) => b.toString(16).padStart(2, '0')).join('')
}
