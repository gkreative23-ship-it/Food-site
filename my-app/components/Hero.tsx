import OrderButton from "./OderButton"

type Heroprops = {
    title: string;
    subtitle: string;
}

export default function Hero({title, subtitle}: Heroprops) {
    return (
        <main>

            <div className="hero-display">
                <h1>{title}</h1>
                <h2 className="hero-h2">{subtitle}</h2>
                

                    <h3>WhatSapp</h3>
                    <OrderButton title="Order Now"/>
                    
                
            </div>
            
        </main>
    )
}