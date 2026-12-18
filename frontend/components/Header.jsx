import Link from 'next/link'

export default function Header() {
    const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || 'null') : null

    function logout() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('user')
            location.href = '/'
        }
    }

    return (
        <header className="border-b border-slate-700 bg-slate-900/40">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                <div>
                    <Link href="/"><a className="text-2xl font-bold text-white">IntelliSecureX</a></Link>
                    <div className="text-sm text-slate-400">Secure Document Portal</div>
                </div>

                <nav className="flex items-center gap-4">
                    <Link href="/"><a className="text-sm text-slate-200 hover:underline">Home</a></Link>
                    <Link href="/login"><a className="text-sm text-slate-200 hover:underline">Login</a></Link>
                    <Link href="/admin"><a className="text-sm text-slate-200 hover:underline">Admin</a></Link>

                    {user ? (
                        <div className="flex items-center gap-3">
                            <div className="text-sm text-slate-300">{user.email}</div>
                            <button onClick={logout} className="text-sm text-rose-400">Logout</button>
                        </div>
                    ) : null}
                </nav>
            </div>
        </header>
    )
}
