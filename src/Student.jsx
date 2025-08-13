import React from 'react'
import PropTypes from 'prop-types';


// props =  read-only properties that are shared between components.
//                A parent component can send data to a child component.
//                key=value

// propTypes = a mechanism that ensures that the passed value
//                        is of the correct datatype.
//                       age: PropTypes.number

// defaultProps = default values for props in case they are not
//                            passed from the parent component
//                            name: "Guest"
export default function Student(props) {
  return (
    <div class="student">
        <p>Name: {props.name ? props.name : Student.defaultProps.name}</p>
        <p>Age: {props.age ? props.age : Student.defaultProps.age}</p>
        <p>Student: {props.isStudent ? "yes" : "no"}</p>
    </div>
  )
}

Student.PropTypes ={
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent : PropTypes.bool,
}

Student.defaultProps = {
  name: "Guest",
  age: 0,
  isStudent: false,
};