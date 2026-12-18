export default function ActivityTable({ activities = [] }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="text-slate-300">
                    <tr>
                        <th className="py-2">User</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {activities.map((r, i) => (
                        <tr key={i} className="border-t border-slate-700">
                            <td className="py-3">{r.user}</td>
                            <td>{r.date}</td>
                            <td>{r.time}</td>
                            <td className={r.status === 'Success' ? 'text-emerald-400' : 'text-rose-400'}>{r.status}</td>
                            <td className="text-rose-300">{r.action}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
