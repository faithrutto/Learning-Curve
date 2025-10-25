
import React, { useState } from 'react'

export default function CodeBlock({ code, lang = 'bash' }) {
    const [copied, setCopied] = useState(false)
    async function copy() {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 1200)
    }
    return (
        <div className="relative bg-gray-900 text-gray-100 rounded-md p-4 text-sm overflow-auto">
            <pre>{code}</pre>
            <button
                onClick={copy}
                className="absolute right-2 top-2 bg-white/10 hover:bg-white/20 text-xs px-2 py-1 rounded"
            >
                {copied ? 'Copied' : 'Copy'}
            </button>
        </div>
    )
}