"use client";

type buttonprop ={
    title: string;
}

export default function OrderButton({title}:buttonprop) {
    function openWhatsApp() {
        window.open(
            "https://wa.me/2349064234221?text=Hello,%20I%20want%20to20order", "_blank"
        );
    }

    return (
        <button className="order-button" onClick={openWhatsApp}>{title}</button>
    );
}
