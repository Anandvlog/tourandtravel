import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'

type AuthMode = 'login' | 'register' | 'forgot' | 'reset'
type Errors = Record<string, string>

interface AuthPageProps {
  initialMode: 'login' | 'register'
  allowBack: boolean
  onBack: () => void
  onAuthenticated: (name: string) => void
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const indianMobilePattern = /^(?:\+91[ -]?)?[6-9]\d{9}$/

function passwordError(password: string) {
  if (password.length < 8) return 'Use at least 8 characters.'
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) return 'Include uppercase, lowercase, and a number.'
  return ''
}

function AuthPage({ initialMode, allowBack, onBack, onAuthenticated }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [errors, setErrors] = useState<Errors>({})
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirmPassword: '', remember: false, terms: false })

  const change = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setMessage('')
  }

  function validateLogin() {
    const next: Errors = {}
    if (!emailPattern.test(form.email)) next.email = 'Enter a valid email address.'
    const passwordMessage = passwordError(form.password)
    if (passwordMessage) next.password = passwordMessage
    return next
  }

  function validateRegistration() {
    const next = validateLogin()
    if (form.name.trim().length < 2 || !/^[a-zA-Z][a-zA-Z .'-]*$/.test(form.name.trim())) next.name = 'Enter your full name (letters only).'
    if (!indianMobilePattern.test(form.mobile.replace(/\s/g, ''))) next.mobile = 'Enter a valid 10-digit Indian mobile number.'
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    if (!form.terms) next.terms = 'Please accept the Terms of Service.'
    return next
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    let next: Errors = {}
    if (mode === 'login') next = validateLogin()
    if (mode === 'register') next = validateRegistration()
    if (mode === 'forgot') {
      if (!emailPattern.test(form.email)) next.email = 'Enter the email address used for your account.'
    }
    if (mode === 'reset') {
      const passwordMessage = passwordError(form.password)
      if (passwordMessage) next.password = passwordMessage
      if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    }
    setErrors(next)
    if (Object.keys(next).length) return

    if (mode === 'forgot') {
      setMessage('If an account exists for this email, a reset link has been sent.')
      setMode('reset')
      return
    }
    if (mode === 'reset') {
      setMessage('Password updated. You can now sign in.')
      setMode('login')
      setForm((current) => ({ ...current, password: '', confirmPassword: '' }))
      return
    }
    onAuthenticated(mode === 'register' ? form.name.trim() : 'Traveller')
  }

  function googleLogin() {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!clientId) {
      setMessage('Google sign-in needs VITE_GOOGLE_CLIENT_ID and a backend callback. Add them to enable the live provider flow.')
      return
    }
    const params = new URLSearchParams({ client_id: clientId, redirect_uri: `${window.location.origin}/auth/google/callback`, response_type: 'code', scope: 'openid email profile', prompt: 'select_account' })
    window.location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`)
  }

  const isLogin = mode === 'login'
  const isRegister = mode === 'register'
  const isForgot = mode === 'forgot'

  return (
    <main className="auth-page">
      <header className="auth-header">{allowBack ? <button className="brand auth-brand" onClick={onBack} aria-label="Return to Roamly home"><span>R</span> ROAMLY</button> : <span className="brand auth-brand"><span>R</span> ROAMLY</span>}{allowBack && <button className="back-button" onClick={onBack}>← Back to home</button>}</header>
      <section className="auth-layout">
        <aside className="auth-aside"><p className="eyebrow">TRAVEL, SIMPLIFIED</p><h1>{isRegister ? 'Your next great escape starts here.' : isForgot ? 'We’ll help you get back on the road.' : mode === 'reset' ? 'Create a new, secure password.' : 'Welcome back, traveller.'}</h1><p>One account for rides, rentals, handpicked packages, rewards, and trip tracking.</p><div className="auth-benefits"><span>✓ Secure bookings and payments</span><span>✓ Save traveller details and addresses</span><span>✓ Get exclusive Roamly offers</span></div></aside>
        <section className="auth-card" aria-label="Authentication">
          <div className="auth-card-heading"><p className="eyebrow">{isRegister ? 'CREATE ACCOUNT' : isForgot ? 'PASSWORD RECOVERY' : mode === 'reset' ? 'SET NEW PASSWORD' : 'SIGN IN'}</p><h2>{isRegister ? 'Start roaming.' : isForgot ? 'Forgot password?' : mode === 'reset' ? 'Reset your password' : 'Sign in to Roamly'}</h2><p>{isRegister ? 'Already have an account? ' : isLogin ? 'New to Roamly? ' : ' '}{(isRegister || isLogin) && <button className="inline-button" onClick={() => { setMode(isRegister ? 'login' : 'register'); setErrors({}); setMessage('') }}>{isRegister ? 'Log in' : 'Create an account'}</button>}</p></div>
          {message && <div className="auth-message" role="status">{message}</div>}
          {(isLogin || isRegister) && <><button className="google-button" type="button" onClick={googleLogin}><span className="google-g">G</span> Continue with Google</button><div className="divider"><span>or continue with email</span></div></>}
          <form className="auth-form" noValidate onSubmit={handleSubmit}>
            {isRegister && <Field label="Full name" name="name" value={form.name} onChange={change} error={errors.name} placeholder="e.g. Ananya Sharma" autoComplete="name" />}
            <Field label="Email address" name="email" type="email" value={form.email} onChange={change} error={errors.email} placeholder="you@example.com" autoComplete="email" />
            {isRegister && <Field label="Mobile number" name="mobile" type="tel" value={form.mobile} onChange={change} error={errors.mobile} placeholder="98765 43210" autoComplete="tel" />}
            {!isForgot && <Field label={mode === 'reset' ? 'New password' : 'Password'} name="password" type="password" value={form.password} onChange={change} error={errors.password} placeholder="At least 8 characters" autoComplete={mode === 'reset' ? 'new-password' : isRegister ? 'new-password' : 'current-password'} />}
            {(isRegister || mode === 'reset') && <Field label="Confirm password" name="confirmPassword" type="password" value={form.confirmPassword} onChange={change} error={errors.confirmPassword} placeholder="Repeat your password" autoComplete="new-password" />}
            {isLogin && <div className="form-utility"><label className="checkbox"><input type="checkbox" name="remember" checked={form.remember} onChange={change} /> Remember me</label><button type="button" className="inline-button" onClick={() => { setMode('forgot'); setErrors({}); setMessage('') }}>Forgot password?</button></div>}
            {isRegister && <label className={`checkbox terms ${errors.terms ? 'invalid' : ''}`}><input type="checkbox" name="terms" checked={form.terms} onChange={change} /> I agree to Roamly’s <button type="button" className="inline-button">Terms of Service</button> and <button type="button" className="inline-button">Privacy Policy</button>{errors.terms && <small>{errors.terms}</small>}</label>}
            <button className="auth-submit" type="submit">{isRegister ? 'Create account' : isForgot ? 'Send reset link' : mode === 'reset' ? 'Update password' : 'Log in'} <span>→</span></button>
          </form>
          {(isForgot || mode === 'reset') && <button className="auth-switch" onClick={() => { setMode('login'); setErrors({}); setMessage('') }}>← Back to sign in</button>}
          {isLogin && <p className="security-note">🔒 Your information is protected with industry-standard encryption.</p>}
        </section>
      </section>
    </main>
  )
}

interface FieldProps {
  label: string
  name: string
  type?: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  error?: string
  placeholder: string
  autoComplete: string
}

function Field({ label, name, type = 'text', value, onChange, error, placeholder, autoComplete }: FieldProps) {
  return <label className={`auth-field ${error ? 'invalid' : ''}`}><span>{label}</span><input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={Boolean(error)} />{error && <small>{error}</small>}</label>
}

export default AuthPage
