import OrderButton from "./OderButton"
export default function Intro() {
    return (
        <main>
            <section className="intro-section">

                <div className="picture">
                    <h2>A Taste You cannot forget</h2>
                </div>

                <div className="copy-area">
                    <h2>Food that connects you with home,<span>no matter the distance</span></h2>
                    <p>Jellof Rice, Egusi Soup and much more</p>
                    <OrderButton title="Click to Order"/>
                </div>

            </section>
        </main>
    )
}