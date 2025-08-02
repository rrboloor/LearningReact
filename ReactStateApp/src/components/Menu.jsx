import React from "react";
import './Menu.css'
import Recipe from './Recipe'

export default function Menu({recipes=[]}){
    return (
        <article>
            <header>
                Delicious Recipes
            </header>
            <div className="recipes">
                {recipes.map((items,i)=>(
                    <Recipe key={i} {...items}/>
                ))}

            </div>
        </article>
    )
}