import React from "react";
import Ingredient from './Ingredient'

export default function IngredientList({list =[]}) {

    return (
        <ul className="ingredients" >
            {list.map((ingredient,i)=>(
                <Ingredient kye={i} {...ingredient}/>
            )

            )}
        </ul>
    )
}