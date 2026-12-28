import Image from "next/image";
import OrderButton from "./OderButton";
type Menu = {
    name: string;
    image: string;
    price: number;
}

const menus: Menu[] = [
    { name: "Okra Soup", image: "/Okra-soup.jpg", price: 2500 },
    { name: "Jellof Rice", image: "/Jellof-rice.jpg", price: 1500 },
    { name: "Spaghetti and peppered-chicken", image: "/Spaghetti-peppered-chicken.jpg", price: 2000 },
    { name: "Vegetable soup and eba", image: "/vegetable-soup.jpg", price: 1500 }
];

export default function DishList() {
    return (
        <main>
            <h2 id="menu-title">Our Menu</h2>
            <ul>
                <div className="list-display">
                    {menus.map((menu) => (
                        <div className="menuCard" key={menu.name}>
                            <Image src={menu.image} alt="food image" width={200} height={200}></Image>
                            <h3>{menu.price}</h3>
                            <OrderButton title="Order Now"/>
                        </div>
                    ))};
                </div>
            </ul>
        </main>
    )
}

