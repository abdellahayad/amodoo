import { Link } from "react-router-dom" 
export default function NotFoundPage() { 
    return( 
        <main className="p-8 flex flex-col justify-center items-center h-full w-full">
            <h1>404</h1> 
            <p>This page doesn't exist.</p> 
            <Link to="/" >Go Home</Link> 
        </main> 
    )     
} 