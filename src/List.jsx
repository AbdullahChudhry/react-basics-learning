import React from "react";
import PropTypes from 'prop-types';
export default function List(props) {
    //itemList.sort((a, b) => a.name.localeCompare(b.name)); // SORT ALPHABETICAL
    //itemList.sort((a, b) => a.calories - b.calories); // SORT BY CALORIES
    //const lowCalItem = itemList.filter(item => item.calories < 100); // FILTER LOW CALORIES
    //const highCalItem = itemList.filter(item => item.calories >= 100); // FILTER HIGH CALORIES

    // const lowCal = fruits.filter(fruit => fruit.calories < 100)

    const itemList = props.items;
    const category = props.category;

    const listItem = itemList.map((items) => (
        <li key={items.id}>
            {items.name} : <b>{items.calories}</b>
        </li>
    ));
    // const ItemLowCal =  lowCal.map(lowCal =><li key={lowCal.id}>{lowCal.name} : <b>{lowCal.calories}</b></li>)
    return (
        <>
            <h3 className="list-category">{category}</h3>
            <ol className="list-items">{listItem}</ol>
            {/* <ol>{ItemLowCal}</ol> */}
        </>
    );
}
List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string,
        calories: PropTypes.number
    })),
}
List.defaultProps = {
    category: "Category",
    items: [],
}
