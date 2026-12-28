import Hero from "@/components/Hero";
import DishList from "@/components/menu";
import Intro from "@/components/intro";

export default function Home() {
  return (
    <main>

      <section id="hero">
        <Hero title="HomeBites" subtitle="The taste of home"/>
      </section>
      <section>
        <Intro />
      </section>
      <section className="menu">
        <DishList />
      </section>
    </main>
  )
}