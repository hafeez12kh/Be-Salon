import {text} from "../constants/text.js";
 function searchBar({search,setSearch}){
    return(
        <div>
            <span>{text.searchSymbol}</span>
            <input type="text" placeholder={text.searchPlaceholder} value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </div>
    );
 }

  export default searchBar;