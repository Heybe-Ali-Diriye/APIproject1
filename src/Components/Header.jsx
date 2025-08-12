import { Link } from "react-router-dom"

function Header(){
    return(
        <div className="flex justify-between bg-green-500 px-14 py-7 text-3xl">
            <h1 className="font-semibold">Heybe</h1>
            <ul className="flex space-x-16">
                <li> <Link to="/">Home</Link></li>
                <li> <Link to="/about">About</Link></li>
                <li> <Link to="/contact">Contact</Link></li>
            </ul>
        

        </div>

        
        
    )
}
export default Header