import { useRef, useState } from 'react'
import axios from 'axios'

export default function UploadBox({ onActivity }) {
    const [file, setFile] = useState(null)
    const [progress, setProgress] = useState(0)
    const [status, setStatus] = useState('')
    const fileRef = useRef()

    async function upload() {
        if (!file) return setStatus('Pick a file first')
        setStatus('Uploading...')
        setProgress(0)
        const fd = new FormData()
        fd.append('file', file)

        try {
            const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/upload`, fd, {
                headers: { 'x-api-key': 'demo-admin-key' },
                onUploadProgress: (ev) => {
                    if (ev.total) setProgress(Math.round((ev.loaded / ev.total) * 100))
                }
            })
            setStatus('Uploaded: ' + res.data.doc_id)
            onActivity && onActivity({ user: 'demo@local', date: new Date().toISOString().slice(0, 10), time: new Date().toLocaleTimeString(), status: 'Success', action: 'Document Upload' })
        } catch (e) {
            setStatus('Upload failed')
            onActivity && onActivity({ user: 'demo@local', date: new Date().toISOString().slice(0, 10), time: new Date().toLocaleTimeString(), status: 'Failed', action: 'Upload Error' })
        }
    }

    function onPick(e) {
        const f = e.target.files?.[0]
        if (f) setFile(f)
    }

    return (
        <div>
            <div className="border-2 border-dashed border-slate-700 rounded p-6 bg-slate-900/30">
                <div className="mb-3 text-slate-300">Drag & drop or choose a file</div>
                <div className="flex items-center gap-3">
                    <input ref={fileRef} type="file" onChange={onPick} />
                    <button onClick={upload} className="px-4 py-2 rounded bg-emerald-500">Upload</button>
                    <div className="text-sm text-slate-400">{file ? file.name : 'No file chosen'}</div>
                </div>

                {progress > 0 && <div className="mt-3 h-2 w-full bg-slate-800 rounded"><div style={{ width: `${progress}%` }} className="h-full bg-emerald-400" /></div>}
                <div className="mt-2 text-sm text-slate-300">{status}</div>
            </div>
        </div>
    )
}
