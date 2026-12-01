import About from "../components/aboutUs/AboutComponent";
// Importo la galleria di foto
import Gallery from "../components/gallery/GalleryComponent";
import { usePageTitle } from "../hooks/usePageTitle";

function AboutPage() {
    usePageTitle("meta.about");
    return (
        <>
            <section>
                <About></About>
            </section>
            <section>
                <Gallery></Gallery>
            </section>
        </>
    );
}

export default AboutPage;
