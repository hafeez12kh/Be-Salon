import {Link} from "react-router-dom";
import{navbarText} from "../constants/text";
import {routes} from "../constants/routes";
import {Search} from "lucide-react";

function Navbar() {
    const navLinkStyle="rounded-full px-4 py-2 text-sm text-gray-700 transition-all duration-300 hover:bg-[#f3eee8] hover:text-black ";
    return(
        <header className=" border-b border-gray-200 bg-[[#faf7f5]">
            <div className="mx-auto flex min-h-[60px] max-w-[1200px] items-center justify-between px-4">

                        <img
            src="/images/logo.png"
            alt="Salon Logo"
            className="h-10 w-10 object-contain rounded-xl"
            />

                <Link to={routes.HOME} className="text-2xl font-serif font-bold text-[#542047]">
                    {navbarText.logo}
                </Link>


                <nav className="flex items-center gap-6 ">
                    <Link to={routes.SALONS} className={navLinkStyle}>{navbarText.salons}</Link>
                    <Link to={routes.BEAUTY_PARLOURS} className={navLinkStyle}>{navbarText.beautyParlours}</Link>
                    <Link to={routes.SPAS} className={navLinkStyle}>{navbarText.spas}</Link>
                    <Link to={routes.FREELANCE} className={navLinkStyle}>{navbarText.freelance}</Link>
                </nav>
                
                <div className="flex items-center gap-4">
                    <button className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-500 transition-all duration-300 hover:bg-[#f3eee8]">
                    <Search  size={20} strokeWidth={2} color={"#542047"}/>
                    </button>
                    <button className="rounded-full border border-[#542047] px-4 py-2 text-[#542047] hover:bg-[#fbeaf8] bg-white">{navbarText.signIn}</button>
                    <button className="rounded-full bg-[#761f60] px-4 py-2 text-white hover:bg-[#4a0b3a]">{navbarText.joinPartner}</button>
                </div>
            </div>

        </header>
    )


    
    }
    export default Navbar;