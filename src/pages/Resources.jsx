
import CodeBlock from '../components/CodeBlock'

export default function Resources() {
    const setup = `npm create vite@latest my-app -- --template react\nnpm install -D tailwindcss postcss autoprefixer\nnpx tailwindcss init -p`
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Resources & Setup</h2>
            <CodeBlock code={setup} lang="bash" />
            <ul className="pl-5 list-disc space-y-1">
                <li>Tailwind Docs — tailwindcss.com</li>
                <li>React Docs — react.dev</li>
                <li>Express Docs — expressjs.com</li>
            </ul>
        </div>
    )
}

