
import React from "react";
import IngredientList from './IngredientList'
import Instructions from "./Insturction";

export default function Recipe({
    name = "Untitled" ,
    ingredients =[],
    steps=[]
}) {
    return (
         <section id={name.toLowerCase().replace(/ /g, "-")}>
            <h1>{name}</h1>
            <IngredientList list={ingredients} />
            <Instructions title="Cooking Instructions" steps={steps} />

        </section>
    )
}