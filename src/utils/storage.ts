export function getStorage(key: string) {
  const value = localStorage.getItem(key)
  if (!value) return null
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}

export function setStorage(key: string, value: any) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeStorage(key: string) {
  localStorage.removeItem(key)
}

export function clearStorage() {
  localStorage.clear()
}

export const storage = {
  get: getStorage,
  set: setStorage,
  remove: removeStorage,
  clear: clearStorage
}

export const sessionStorage = {
  get(key: string) {
    const value = window.sessionStorage.getItem(key)
    if (!value) return null
    try {
      return JSON.parse(value)
    } catch {
      return value
    }
  },

  set(key: string, value: any) {
    window.sessionStorage.setItem(key, JSON.stringify(value))
  },

  remove(key: string) {
    window.sessionStorage.removeItem(key)
  },

  clear() {
    window.sessionStorage.clear()
  },
}
