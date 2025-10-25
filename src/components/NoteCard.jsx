

export default function NoteCard({ title, bullets }) {
    return (
        <div className="p-4 bg-white/60 dark:bg-pink-900 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-100">
                {bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                ))}
            </ul>
        </div>
    )
}
