import Head from 'next/head'
import Header from '../components/Header'
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Login() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [pw, setPw] = useState('')
    const [msg, setMsg] = useState('')

    function submit() {
        // Very simple demo auth (do NOT use in prod)
        if (email === 'admin@local' && pw === 'admin123') {
            localStorage.setItem('user', JSON.stringify({ role: 'admin', email }))
            router.push('/admin')
            return
        }
        if (email && pw) {
            localStorage.setItem('user', JSON.stringify({ role: 'user', email }))
            router.push('/')
            return
        }
        setMsg('Provide credentials')
    }

    return (
        <>
            <Head><title>Login · IntelliSecureX</title></Head>
            <div className="min-h-screen bg-slate-900 text-slate-100">
                <Header />
                <main className="max-w-md mx-auto mt-24 p-6">
                    <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                        <h2 className="text-2xl font-semibold mb-4">Login</h2>
                        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email" className="w-full p-2 rounded mb-3 bg-slate-900 border border-slate-700" />
                        <input value={pw} onChange={e => setPw(e.target.value)} placeholder="password" type="password" className="w-full p-2 rounded mb-3 bg-slate-900 border border-slate-700" />
                        <button onClick={submit} className="px-4 py-2 bg-emerald-500 rounded">Login</button>
                        <div className="mt-3 text-sm text-rose-400">{msg}</div>
                        <div className="mt-4 text-xs text-slate-400">Demo admin: admin@local / admin123</div>
                    </div>
                </main>
            </div>
        </>
    )
}
