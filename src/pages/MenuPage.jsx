import Menu from "../components/menu/MenuComponent";
import { usePageTitle } from "../hooks/usePageTitle";

function MenuPage() {
    usePageTitle("meta.menu");
    return (
        <section>
            <Menu></Menu>
        </section>
    );
}

export default MenuPage;
