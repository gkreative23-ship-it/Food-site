import Image from "next/image"

type Cardprop = {
    text: string;
    image: string;
}

export default function Card({ text, image }: Cardprop) {
    return (
        <main>
            <div className="display-card">
                
                <Image src={image} alt="placeholder image" width={155} height={155}></Image>
                <div className="text">
                    <h3>{text}</h3>
                </div>
                
            </div>
        </main>
    )
}