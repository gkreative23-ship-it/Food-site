import Link from "next/link"

export default function Header() {
    return (
        <main>
            <header>

                <nav>

                    <h2 id="website-name">HomeBites</h2>

                        <Link href="/">Home</Link>{""}
                        <Link href="/gallery">Gallery</Link>

                    

                </nav>
                
            </header>
                
            
        </main>
    )
}