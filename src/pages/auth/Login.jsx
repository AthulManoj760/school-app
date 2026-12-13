import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import { Eye, EyeOff } from 'lucide-react'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const { user, signIn } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (user) {
            navigate('/', { replace: true })
        }
    }, [user, navigate])

    const handleLogin = async (e) => {
        e.preventDefault()
        if (loading) return
        setLoading(true)
        try {
            const trimmedEmail = email.trim()
            const trimmedPassword = password.trim()
            const { error } = await signIn(trimmedEmail, trimmedPassword)
            if (error) {
                toast.error(error.message || 'Invalid login credentials. Please check your email and password.')
            } else {
                toast.success('Welcome back!')
                navigate('/', { replace: true })
            }
        } catch (err) {
            console.error('Login error:', err)
            toast.error(err.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-900 bg-gradient-to-br from-zinc-900 via-violet-950 to-indigo-950 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl w-full max-w-md p-8">

                {/* Logo & Title */}
                <div className="text-center mb-8">
                    <img src="/logo-full.png" alt="Omnia - School Management System" className="h-20 w-auto mx-auto mb-3 object-contain drop-shadow-[0_4px_20px_rgba(139,92,246,0.35)]" />
                    <p className="text-zinc-300 text-sm">Sign in to your workspace</p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white placeholder-zinc-500 transition-all"
                            placeholder="user@school.com"
                            required
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-sm font-medium text-zinc-300">
                                Password
                            </label>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 text-white placeholder-zinc-500 transition-all pr-12"
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition p-1"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 disabled:from-violet-500/50 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-violet-500/25 mt-2"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-center text-xs font-semibold text-zinc-500 uppercase tracking-widest mt-8">
                    Omnia Management System
                </p>
            </div>
        </div>
    )
}
