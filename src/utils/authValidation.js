const DISPOSABLE_EMAIL_DOMAINS = [
  'mailinator.com',
  'yopmail.com',
  'tempmail.com',
  'temp-mail.org',
  '10minutemail.com',
  'guerrillamail.com',
  'sharklasers.com',
  'trashmail.com',
]

const BASIC_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateRegistrationEmail(email, role) {
  const normalized = String(email || '').trim().toLowerCase()
  if (!normalized) {
    return { empty: true, valid: false, message: '' }
  }

  if (!BASIC_EMAIL_REGEX.test(normalized)) {
    return {
      empty: false,
      valid: false,
      message: 'Format alamat email belum valid.',
    }
  }

  const domain = normalized.split('@')[1] || ''

  if (role === 'pelamar' && domain !== 'gmail.com') {
    return {
      empty: false,
      valid: false,
      message: 'Akun pelamar wajib menggunakan alamat email @gmail.com.',
    }
  }

  if (DISPOSABLE_EMAIL_DOMAINS.includes(domain)) {
    return {
      empty: false,
      valid: false,
      message: 'Domain email sementara tidak diperbolehkan. Gunakan email aktif yang permanen.',
    }
  }

  return {
    empty: false,
    valid: true,
    message:
      role === 'pelamar'
        ? 'Format email Gmail valid.'
        : 'Format email perusahaan valid dan dapat menerima kode OTP.',
  }
}

export function evaluatePasswordRules(password) {
  const value = String(password || '')
  const minLength = value.length >= 8
  const hasUpper = /[A-Z]/.test(value)
  const hasLower = /[a-z]/.test(value)
  const hasNumber = /[0-9]/.test(value)

  const passedCount = [minLength, hasUpper, hasLower, hasNumber].filter(Boolean).length
  const isValid = passedCount === 4

  let strengthLabel = 'Lemah'
  if (passedCount === 4 && value.length >= 12) {
    strengthLabel = 'Sangat Kuat'
  } else if (passedCount === 4) {
    strengthLabel = 'Kuat'
  } else if (passedCount >= 2) {
    strengthLabel = 'Cukup'
  }

  return {
    empty: value.length === 0,
    minLength,
    hasUpper,
    hasLower,
    hasNumber,
    passedCount,
    isValid,
    strengthLabel,
    items: [
      { key: 'minLength', label: 'Minimal 8 karakter', passed: minLength },
      { key: 'hasUpper', label: 'Mengandung huruf besar (A-Z)', passed: hasUpper },
      { key: 'hasLower', label: 'Mengandung huruf kecil (a-z)', passed: hasLower },
      { key: 'hasNumber', label: 'Mengandung angka (0-9)', passed: hasNumber },
    ],
  }
}

export function evaluatePasswordMatch(password, confirmation) {
  const pass = String(password || '')
  const confirm = String(confirmation || '')

  if (!confirm) {
    return { checked: false, matches: false, message: '' }
  }

  if (pass === confirm) {
    return { checked: true, matches: true, message: 'Konfirmasi kata sandi cocok.' }
  }

  return {
    checked: true,
    matches: false,
    message: 'Konfirmasi kata sandi belum sama.',
  }
}
