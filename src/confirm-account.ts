const title = document.querySelector('#confirmation-title')!
const message = document.querySelector('#confirmation-message')!
const openApp = document.querySelector<HTMLAnchorElement>('#open-app')!

const projectRef = import.meta.env.VITE_AUTH_CONFIRM_PROJECT_REF
const publishableKey = import.meta.env.VITE_AUTH_CONFIRM_PUBLISHABLE_KEY
const qaProjectRef = 'jakmqcdminvkyuaddlxz'

function showStatus(heading: string, detail: string) {
  title.textContent = heading
  message.textContent = detail
}

function showInvalidLink() {
  showStatus(
    'Este enlace ya no está disponible',
    'El enlace es inválido, venció o ya se utilizó. Abre Finzora Rent para iniciar sesión o solicitar otra confirmación.',
  )
}

function showUnconfirmedResult() {
  showStatus(
    'No pudimos confirmar el resultado',
    'Abre Finzora Rent e intenta iniciar sesión. Si se te solicita confirmar tu correo, pide un enlace nuevo.',
  )
}

async function confirmAccount() {
  const { hash, search, pathname } = window.location
  const tokens = new URLSearchParams(hash.slice(1)).getAll('token_hash')
  if (hash || search) window.history.replaceState(null, '', pathname)

  if (tokens.length !== 1 || !/^[A-Za-z0-9_-]{1,256}$/.test(tokens[0])) {
    showInvalidLink()
    return
  }

  if (!projectRef || !publishableKey) {
    showUnconfirmedResult()
    return
  }

  try {
    const response = await fetch(`https://${projectRef}.supabase.co/auth/v1/verify`, {
      method: 'POST',
      headers: { apikey: publishableKey, 'content-type': 'application/json' },
      body: JSON.stringify({ type: 'signup', token_hash: tokens[0] }),
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(10000),
    })

    if ([400, 403, 422].includes(response.status)) {
      showInvalidLink()
      return
    }

    // The confirmation verifies the account. The web page never persists the returned session.
    const result = response.ok ? await response.json() : null
    if (!result?.user?.id || typeof result.user.email_confirmed_at !== 'string' ||
      !Number.isFinite(Date.parse(result.user.email_confirmed_at))) {
      showUnconfirmedResult()
      return
    }

    showStatus('¡Tu cuenta está confirmada!', 'Ya puedes iniciar sesión en la aplicación.')
    openApp.href = projectRef === qaProjectRef ? 'finzora-rent-qa:///' : 'rentaliamobileapp:///'
    openApp.hidden = false
  } catch {
    showUnconfirmedResult()
  }
}

void confirmAccount()
