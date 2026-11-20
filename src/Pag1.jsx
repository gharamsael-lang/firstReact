import { Link } from "react-router-dom";

function Pag1() {
    return (  
        <div>
            
            <h1>The Page 1</h1>
            <p>Hello, World!</p>
            <Link to="/Pag2">Go to Page 2</Link>

        </div>
    )
}

export default Pag1;
