import Reservation from "../components/reservation/ReservationComponent";
import { usePageTitle } from "../hooks/usePageTitle";

function ReservationPage() {
    usePageTitle("meta.book");
    return (
        <section>
            <Reservation></Reservation>
        </section>
    );
}

export default ReservationPage;
