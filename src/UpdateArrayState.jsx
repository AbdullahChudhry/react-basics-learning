import React, { useState } from "react"
import './App.css'

export default function UpdateArrayState() {
    const [foods, setFoods] = useState(["apple", "banana", "orange"])

    function handleAddFoods() {
        const getfood = document.getElementById("getFood").value;
        document.getElementById("getFood").value = '';
        setFoods(f => [...f, getfood])
    }

    function handleRemoveFood(index) {
        setFoods(foods.filter((_, i) => i !== index))
    }
    return (
        <div>
            <h3>List of food items</h3>
            <ul >
                {
                    foods.map((food, index) => <li key={index} onClick={() => handleRemoveFood(index)}> {food}</li>
                    )
                }
            </ul>
            <input type="text" id="getFood" placeholder="enter food item" />
            <button onClick={handleAddFoods} className="updateArrarybtn">Add food</button>
        </div >
    )
}
