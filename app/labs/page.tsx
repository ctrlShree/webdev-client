import Link from "next/link";

export default function Labs() {
    return (
        <div id="wd-labs" className="p-4">
            <h1>Labs</h1>
            <p>Shreyash Sawant</p>
            <p>
                <a href="https://github.com/ctrlShree/webdev-client" id="wd-github">
                    GitHub Repository
                </a>
            </p>
            <ul>
                <li><Link href="/labs/lab1" id="wd-lab1-page-link">Lab 1: HTML Examples</Link></li>
                <li><Link href="/labs/lab2" id="wd-lab2-page-link">Lab 2: CSS Basics</Link></li>
                <li><Link href="/labs/lab3" id="wd-lab3-page-link">Lab 3: JavaScript Fundamentals</Link></li>
                <li><Link href="/labs/lab4" id="wd-lab4-link">Lab 4: Managing Client State</Link></li>
                <li><Link href="/labs/lab5" id="wd-lab5-link">Lab 5: HTTP Servers</Link></li>
                <li><Link href="/labs/lab6" id="wd-lab6-link">Lab 6: MongoDB</Link></li>
                <li><Link href="/" id="wd-kambaz-link">Kambaz</Link></li>
                <li><a href="https://github.com/ctrlShree/webdev-server" id="wd-server-github">Node Server GitHub Repository</a></li>
                <li><a href="https://webdev-server-6a.onrender.com" id="wd-server-url">Node Server (Render)</a></li>
            </ul>
        </div>
    );
}