import Navbar from "../components/Navbar";
import MoviesGrid from "./components/MoviesGrid";
import Footer from "../components/Footer";

function List() {
    return (
        <div>
            <Navbar active="2"/>
            <MoviesGrid/>
            <Footer/>
        </div>
    );
}

export default List;