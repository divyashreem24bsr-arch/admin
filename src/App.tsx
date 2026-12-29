import { useState } from 'react'
import './App.css'
import '@baggrabs/styles/tailwind.css'
import { AdminDashboard } from './components/AdminDashboard'

const adminKey = 'baggrabs-admin-session'

function App() {
	const [authenticated, setAuthenticated] = useState(
		() => localStorage.getItem(adminKey) === 'true'
	)
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')

	const login = (event: React.FormEvent) => {
		event.preventDefault()
		if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) {
			setError('Use a valid email and a password of at least 6 characters.')
			return
		}
		localStorage.setItem(adminKey, 'true')
		setAuthenticated(true)
	}

	const logout = () => {
		localStorage.removeItem(adminKey)
		setAuthenticated(false)
	}

	if (!authenticated) {
		return (
			<main className="admin-login">
				<section className="admin-login-brand">
					<div>
						<span>B</span>
					</div>
					<p>BAGGRABS</p>
					<h1>
						Boutique <em>Owner Studio.</em>
					</h1>
					<small>
						Authorized administration access only. Mock authentication for
						frontend demonstration.
					</small>
				</section>
				<form className="admin-login-form" onSubmit={login}>
					<p>ADMIN PORTAL</p>
					<h2>Welcome back.</h2>
					<label>
						Email address
						<input
							type="email"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							placeholder="owner@baggrabs.com"
						/>
					</label>
					<label>
						Password
						<input
							type="password"
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							placeholder="At least 6 characters"
						/>
					</label>
					{error && (
						<small className="admin-login-error">{error}</small>
					)}
					<button>Sign in to Dashboard</button>
					<span>
						Mock login — ordinary customer accounts are not used for admin
						access.
					</span>
				</form>
			</main>
		)
	}

	return <AdminDashboard onLogout={logout} />
}

export default App
