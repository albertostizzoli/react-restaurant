import About from "../components/aboutUs/AboutComponent";
import { usePageTitle } from "../hooks/usePageTitle";

function AboutPage() {
    usePageTitle("meta.about");
    return (
        <section>
            <About></About>
        </section>
    );
}

export default AboutPage;
