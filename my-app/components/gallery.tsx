import Card from "./card";
import OrderButton from "./OderButton";

export default function Gallery(){
    return (
        <main>


                <div className="show-cards">

                <Card text="Jellof Rice" image="/Jellof-rice.jpg" />
                <Card text="Amala and Draw Soup" image="/Amala-and-draw-soup.jpg" />
                <Card text="Chicken Pie" image="/Chicken-Pie.jpg" />
                <Card text="Moimoi" image="/Moimoi.jpg" />
                <Card text="Yam and Egg Sauce" image="/Yam-and-Egg-sauce.jpg"/>
                <Card text="Okra Soup" image="/Okra-soup.jpg" />
                <Card text="Amala and Ewedu" image="/Amala-Ewedu.jpg"/>
                <Card text="Delish Suya" image="/Suya.jpg" />
                <Card text="Vegatable Soup" image="/vegetable-soup.jpg" />
                <Card text="Spaghetti and Peppered Chicken" image="/Spaghetti-peppered-chicken.jpg"/>

            </div>
            <div className="button">
                <OrderButton title="Order Now"/>
            </div>
            
                
        </main>
    )
}