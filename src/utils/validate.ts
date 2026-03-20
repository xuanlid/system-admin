export function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

export function isPassword(password: string): boolean {
  return password.length >= 6 && password.length <= 20
}

export function isUrl(url: string): boolean {
  return /^https?:\/\/.+/.test(url)
}

export function isNumber(value: string): boolean {
  return /^\d+$/.test(value)
}
