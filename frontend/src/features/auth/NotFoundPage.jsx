import { Link } from "react-router-dom"

export default function NotFoundPage() {
    return(
        <main className="p-8">
            <h1>404</h1>
            <p>This page dosen't exist.</p>
            <Link to="/" >Go Home</Link>
        </main>
    )    
}