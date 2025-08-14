import React from "react";
import Card from "./Card";
import "./index.css";
import Button from "./Button";
import Student from "./Student";
import UserGreeting from "./UserGreeting";
import List from "./List";
import ButtonEvent from "./ButtonEvent";
import ProfilePicture from "./ProfilePicture";
import MyComponent from "./MyComponent";
import Updater from "./Updater";
import UpdateObject from "./UpdateObject";
import UpdateArrayState from "./UpdateArrayState";
import ArrayObjectStateChange from "./ArrayObjectStateChange";

export default function App() {
  const fruits = [
    { id: 1, name: "apple", calories: 95 },
    { id: 2, name: "banana", calories: 104 },
    { id: 3, name: "orange", calories: 47 },
    { id: 4, name: "coconut", calories: 150 },
    { id: 5, name: "pineapple", calories: 55 },
  ];

  const vegetables = [
    { id: 6, name: "potatoes", calories: 110 },
    { id: 7, name: "celery", calories: 15 },
    { id: 8, name: "carrots", calories: 25 },
    { id: 9, name: "corn", calories: 63 },
    { id: 10, name: "broccoli", calories: 50 },
  ];
  return (
    <>
      <h2>----An example of card----</h2>
      <Card />
      <br />
      <h1>----just a button in its code u find how  to do css in in jsx file----</h1>
      <Button />
      <br />
      <h2>----Example of props---- </h2>
      < Student name="ALi" age={20} isStudent={true} />
      <Student name="Ahmad" age={29} isStudent={false} />
      <Student name="Saim" age={22} isStudent={true} />
      <Student name="Hashir" age={30} isStudent={false} />
      <Student />
      <br />
      <h2>----simple example of login----</h2>
      <UserGreeting isLogIn={true} userName="Abdullah" />
      <br />
      <h2>----Example of how to render list item----</h2>
      {fruits.length > 0 ? < List items={fruits} category="Fruits" /> : null}
      <List items={vegetables} category="Vegetables" />
      <br />

      <h2>----Example of click events----</h2>
      <ButtonEvent />
      <br />
      < ProfilePicture />
      <br />

      <h2>----Example of onChange----</h2>
      <MyComponent />
      <br />
      <h2>----Example of Updater function----</h2>
      <Updater />
      <br />
      <h2>----Example of how to update the state of an object----</h2>
      <UpdateObject />
      <br />
      <h2>Example of how to update the state of an array</h2>
      <UpdateArrayState />
      <br />
      <h2>----how to update the state of both object and array----</h2>
      <ArrayObjectStateChange />
    </>
  );
}
