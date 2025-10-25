
import CodeBlock from '../components/CodeBlock'
import NoteCard from '../components/NoteCard'

function Frontend() {
    const snippet = `// React Counter
import React, { useState } from 'react'
export default function Counter() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n+1)}>Count: {n}</button>
}`
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Frontend Fundamentals</h2>
            <div className="grid md:grid-cols-2 gap-4">
                <NoteCard
                    title="Core Topics"
                    bullets={['HTML structure', 'CSS styling with Tailwind', 'React components & hooks']}
                />
                <NoteCard
                    title="Practice"
                    bullets={['Build a todo app', 'Create a responsive navbar', 'Use API fetch calls']}
                />
            </div>
            <CodeBlock code={snippet} lang="jsx" />
        </div>
    )
}
export default Frontend