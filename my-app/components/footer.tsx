import Link from "next/link"
export default function Footer() {
    return (
        <footer>
            
            <div className="links">

                <Link href="/">Home</Link>{""}
                <Link href="/gallery">Gallery</Link>

            </div>
            
            <div className="hours">

                <h3>Monday-Thurday: 4pm-10pm</h3>
                <h3>Friday-Saturday: 3pm-10pm</h3>

            </div>

            <div className="connect">
                <h3>Phone Number: <span>+2349064234221</span></h3>
                <h3><Link href= "https://wa.me/2349064234221?text=Hello,%20I%20want%20to20order" target="_blank">WhatsApp</Link></h3>
            </div>

            <div className="info">
                <h3>Sample Website</h3>
                <h3>&copy; 2026 HomeBites</h3>
            </div>

        </footer>
    )
}