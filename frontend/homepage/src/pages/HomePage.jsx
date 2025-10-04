import Slider from "../components/ui/Slider";
import ProductoDetalle from "../components/product/ProductDetail";
import Hero from "../components/ui/Hero";

function Home() {
    return (
        <main className="bg-pink-100 w-full m-0">
        <Hero/>
        <Slider/>
        <ProductoDetalle/>
        </main>
    )
};

export default Home