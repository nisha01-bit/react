import React from "react";
import { useState } from "react";
import UserForm from "../components/UserForm";
import UserCard from "../components/UserCard";
import Navbar from "../components/Navbar";
import Header from "../components/Header";

function App() {
  const [userCard, setUserCard] = useState([]);
  const [updateCard, setUpdateCard] = useState(null);
  const [editInd, setEditInd] = useState(null);

  console.log(userCard);
  const deleteCard = (index) => {
    let delCard = userCard.filter((val, ind) => {
      //explicit return beacuse i use {} and otherhande we use () is called implicit return in which don't need write return
      return ind !== index;
    });
    setUserCard(delCard);
  };

  const updateUserCard = (index) => {
    let upCard = userCard[index];
    setUpdateCard(upCard);
    setEditInd(index);
  };

  return (
    <div className="min-h-screen bg-[#E8DCCB]">
      <Navbar />
      <UserForm
        setUserCard={setUserCard}
        updateCard={updateCard}
        setUpdateCard={setUpdateCard}
        editInd={editInd}
        setEditInd={setEditInd}
      />
      <div className="flex flex-wrap gap-3 p-5">
        {userCard.map((val, ind) => {
          return (
            <UserCard
              key={ind}
              val={val}
              index={ind}
              deleteCard={deleteCard}
              updateUserCard={updateUserCard}
            />
          );
        })}
      </div>
      <Header />
    </div>
  );
}

export default App;
