import Head from 'next/head'
import Header from '../components/Header'
import ActivityTable from '../components/ActivityTable'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function Admin() {
    const router = useRouter()
    const [activities, setActivities] = useState([])

    useEffect(() => {
        const u = JSON.parse(localStorage.getItem('user') || 'null')
        if (!u || u.role !== 'admin') {
            router.push('/login')
            return
        }
        // demo seed
        setActivities([
            { user: 'john@example.com', date: '2025-01-15', time: '09:25 AM', status: 'Success', action: 'Document Upload' },
            { user: 'unknown@hacker.com', date: '2025-01-15', time: '03:42 AM', status: 'Failed', action: 'Unauthorized Access Attempt' },
        ])
    }, [])

    return (
        <>
            <Head><title>Admin · IntelliSecureX</title></Head>
            <div className="min-h-screen bg-slate-900 text-slate-100">
                <Header />
                <main className="max-w-6xl mx-auto px-6 py-8">
                    <h1 className="text-3xl font-bold mb-6">DARD Admin Console</h1>

                    <div className="grid grid-cols-3 gap-6">
                        <div className="col-span-2 rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                            <h3 className="text-lg font-semibold mb-4">Real-Time Activity Monitor</h3>
                            <ActivityTable activities={activities} />
                        </div>

                        <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                            <h3 className="text-lg font-semibold mb-4">Stats</h3>
                            <p className="text-sm text-slate-400">Active users, threats, documents — demo values</p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    )
}
