
import NoteCard from '../components/NoteCard'

export default function Home() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-extrabold">Full‑Stack Study Notes</h1>
            <p className="text-gray-600">
                Guided notes from frontend to backend with progressive learning.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
                <NoteCard
                    title="Learning Path"
                    bullets={['HTML/CSS basics', 'React fundamentals', 'Express + Node backend', 'Database integration']}
                />
                <NoteCard
                    title="How to use"
                    bullets={['Read guide notes', 'Try code snippets', 'Build mini-projects']}
                />
            </div>
        </div>
    )
}