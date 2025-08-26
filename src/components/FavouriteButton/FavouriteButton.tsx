import { useState } from "react"

const FavouriteButton = () =>{
    const [isFavourite,setIsFavourite]=useState<boolean>(false);
    return(
        <button onClick={()=>setIsFavourite(!isFavourite)}>
            {isFavourite?'❤️':'🤍'}
        </button>
    )
}

export default FavouriteButton;