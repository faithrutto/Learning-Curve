
import CodeBlock from '../components/CodeBlock'
import NoteCard from '../components/NoteCard'

export default function Backend() {
    const server = `import express from 'express'\nconst app = express()\napp.get('/', (req,res)=>res.send('Hello backend'))\napp.listen(4000)`
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Backend (Node + Express)</h2>
            <div className="grid md:grid-cols-2 gap-4">
                <NoteCard
                    title="Node Basics"
                    bullets={['Express framework', 'Routing & middleware', 'Serving JSON']}
                />
                <NoteCard
                    title="Next Steps"
                    bullets={['Connect a database', 'Add CRUD endpoints', 'Integrate frontend fetch']}
                />
            </div>
            <CodeBlock code={server} lang="js" />
        </div>
    )
}
