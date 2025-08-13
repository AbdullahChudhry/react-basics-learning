// onChange = Event handler used primarily with form elements.
//                       ex. <input>, <textarea>, <select>, <radio>
//                       Triggers a function every time the value of the input changes.

import React, { useState } from 'react'

export default function MyComponent() {
    const [name, setName] = useState("Guest")
    const [quantity, setQuantity] = useState(1)
    const [comment, setComment] = useState("")
    const [payment, setPayment] = useState("")
    const [shipping, setShipping] = useState("")


    const handleName = (event) => {
        setName(event.target.value)
    }
    const handleQuantity = (event) => {
        setQuantity(event.target.value)
    }
    const handleComment = (event) => {
        setComment(event.target.value)
    }
    const handlePayment = (event) => {
        setPayment(event.target.value)
    }
    const handleShipping = (event) => {
        setShipping(event.target.value)
    }
    return (
        <>
            <input type="text" value={name} onChange={handleName} />
            <p>Name: {name}</p>
            <input type="number" value={quantity} onChange={handleQuantity} />
            <p>Quantity: {quantity}</p>
            <textarea name="" id="" placeholder='enter your feedback' value={comment} onChange={handleComment}></textarea >
            <p>Comment : {comment}</p>
            <select name="" id="" value={payment} onChange={handlePayment}>
                <option value="select your payment method">select your payment method</option>
                <option value="visa">Visa</option>
                <option value="master card">Master Card</option>
                <option value="gift card">Gift Card</option>
            </select>
            <p>payment method : {payment}</p>
            <label htmlFor="">

                <input type="radio" value="pick up"
                    checked={shipping === "pick up"}
                    onChange={handleShipping} /> pick up
            </label>
            <label htmlFor=""><br />
                <input type="radio" value="delivery"
                    checked={shipping === "delivery"}
                    onChange={handleShipping} /> Delivery
            </label>
            <p>Shipping : {shipping}</p>
        </ >

    )
}
