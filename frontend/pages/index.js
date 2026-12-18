import Head from 'next/head'
import Header from '../components/Header'
import UploadBox from '../components/UploadBox'
import ActivityTable from '../components/ActivityTable'
import { useState } from 'react'

export default function Home() {
  const [activities, setActivities] = useState([
    // demo row
    { user: 'john@example.com', date: '2025-01-15', time: '09:25 AM', status: 'Success', action: 'Document Upload' }
  ])

  function pushActivity(row) {
    setActivities(a => [row, ...a].slice(0, 40))
  }

  return (
    <>
      <Head>
        <title>IntelliSecureX — Dashboard</title>
      </Head>

      <div className="min-h-screen bg-slate-900 text-slate-100">
        <Header />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7">
              <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                <h2 className="text-2xl font-semibold mb-3">Document Upload</h2>
                <UploadBox onActivity={pushActivity} />
              </div>

              <div className="mt-6 rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                <h3 className="text-xl font-medium mb-3">Real-Time Activity Monitor</h3>
                <ActivityTable activities={activities} />
              </div>
            </div>

            <aside className="col-span-5 space-y-6">
              <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                <h3 className="text-lg font-semibold mb-3">Quick Download</h3>
                <QuickDownload />
              </div>

              <div className="rounded-lg border border-slate-700 bg-slate-800/60 p-6">
                <h3 className="text-lg font-semibold mb-3">Upload Stats</h3>
                <p className="text-sm text-slate-400">Small chart / stats go here (demo)</p>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </>
  )
}

function QuickDownload() {
  const [id, setId] = useState('')
  const [msg, setMsg] = useState('')

  async function fetchDoc() {
    if (!id) return setMsg('Enter doc id')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/download/${id}`, {
        headers: { 'x-api-key': 'demo-user-key' }
      })
      const j = await res.json()
      setMsg(JSON.stringify(j, null, 2))
    } catch (e) {
      setMsg('Fetch failed: ' + String(e))
    }
  }

  return (
    <>
      <input placeholder="doc id" value={id} onChange={e => setId(e.target.value)} className="w-full p-2 bg-slate-900 border border-slate-700 rounded mb-3" />
      <button onClick={fetchDoc} className="px-4 py-2 rounded bg-emerald-500">Fetch</button>
      <pre className="mt-3 text-xs bg-slate-900 p-2 rounded text-slate-200 whitespace-pre-wrap">{msg}</pre>
    </>
  )
}
