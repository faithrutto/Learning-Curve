
import { NavLink, useLocation } from 'react-router-dom'
export default function Nav() {
    const loc = useLocation()
    return (
        <nav className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <div className="font-bold">FS Notes</div>
                <div className="hidden sm:flex gap-2">
                    {['/', '/frontend', '/backend', '/resources'].map((path, i) => (
                        <NavLink
                            key={i}
                            to={path}
                            end={path === '/'}
                            className={({ isActive }) =>
                                `px-3 py-1 rounded ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-200'}`
                            }
                        >
                            {path === '/' ? 'Home' : path.replace('/', '').replace(/^[a-z]/, c => c.toUpperCase())}
                        </NavLink>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600 dark:text-gray-300 hidden sm:inline">{loc.pathname}</span>
                <button
                    onClick={() => setDark(!dark)}
                    className="px-3 py-1 rounded border border-gray-200 dark:border-gray-700 text-sm"
                >

                </button>

            </div>
        </nav>
    )
}
