import React, {  useState } from 'react'

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function Button({children,onClick}){
    return <button className='button' onClick={onClick}>{children}</button>
  }

export default function App() {
  const [friends,setFriends] = useState (initialFriends)
  const [showaddfriend,setShowaddFriend] = useState(false)
  const [selectedfriend,setSelectedFriend] = useState(null)
  
  function onShowFriend(){
    setShowaddFriend(show=>!show)
  }

  function onAddFriends(friend){
    setFriends(friends=> [...friends,friend])
    setShowaddFriend(false)
  }

  function onSelectionfriend(friend){
    // setSelectedFriend(friend)
    setSelectedFriend((curr)=> (curr?.id === friend.id ? null: friend));
    setShowaddFriend(false);
  }

  function handleSplitbill(value){
   console.log(value)

   setFriends((friends)=>friends.map((friend)=>friend.id === selectedfriend.id ? {...friend,balance:friend.balance + value} : friend));
   setSelectedFriend(null);
  }

  return (
    <div className='app'>
      <div className='sidebar'>
    <FrinedList friends={friends} onSelectionfriend={onSelectionfriend} selectedfriend={selectedfriend}/>

    {showaddfriend && <FormAddFriend onAddFriends={onAddFriends} />}

    <Button onClick={onShowFriend}>{showaddfriend ? "close" : "Add Friend"}</Button>
    </div>

    {selectedfriend && <FormSplitBill selectedfriend={selectedfriend} onSplit={handleSplitbill} key={selectedfriend.id}/>}
    </div>
  )
}

function FrinedList({friends,onSelectionfriend,selectedfriend}){
  
  return <ul>{friends.map(friend=> (<Friend friend={friend} key={friend.id}
     onSelectionfriend={onSelectionfriend}
      selectedfriend={selectedfriend}/>))}</ul> 
}


function Friend({friend,onSelectionfriend,selectedfriend}){
  const isSelected = selectedfriend?.id === friend.id;

   return (<li className={isSelected ? "selected" : ''}>
     <img src={friend.image} alt={friend.name}/>
     <h3>{friend.name}</h3>

     {friend.balance < 0 &&(
      <p className='red'>you owe {friend.name} {Math.abs(friend.balance)}$</p>
     )}

       {friend.balance > 0 &&(
      <p className='green'>{friend.name} owes you {Math.abs(friend.balance)}$</p>
     )}

     {friend.balance === 0 &&(
      <p>you and {friend.name} are even</p>
     )}
     <Button onClick={()=>onSelectionfriend(friend)}>{isSelected ? "close" : "select"}</Button>
   </li>
   )
}

  

function FormAddFriend({onAddFriends}){

  const [name,setName] = useState("");
  const [image,setImage] = useState("https://i.pravatar.cc/48");

  function handlesubmit(e){
   e.preventDefault();

   if(!name || !image) return;

   const id = crypto.randomUUID();
   const newFriend ={
    id,
    name,
    image:`${image}?=${id}`,
    balance:0
   };
   onAddFriends(newFriend);

   setName("");
   setImage("https://i.pravatar.cc/48")
  }


  return <form className='form-add-friend' onSubmit={handlesubmit}>
   <label>🧑‍🤝‍🧑Friend name</label>
   <input type='text' value={name} onChange={(e)=>setName(e.target.value)}/>

   <label>🖼️Image URL</label>
   <input type='text' value={image} onChange={(e)=>setImage(e.target.value)}/>
   <Button>Add</Button>
  </form>
}

function FormSplitBill({selectedfriend,onSplit}){
  const [bill,setBill] = useState("")
  const [paidByUser,setPaidByUser]= useState("")
  const paidbyfriend = bill ? bill-paidByUser : "";
  const [whoIsPaying,setWhoIsPaying] = useState("user")

function handlesubmit(e){
  e.preventDefault();

  

  if(!bill || !paidByUser) return ;
   onSplit(whoIsPaying === "user" ? paidbyfriend : -paidByUser)
}

  return (
  <form className='form-split-bill' onSubmit={handlesubmit}>
   <h2>Split a bill with {selectedfriend.name}</h2>

   <label>💰 Bill Value</label>
   <input type='text' value={bill} onChange={(e)=>setBill(Number(e.target.value))}/>
   
   <label>🧍‍♀️ Your expense</label>
   <input type='text' value={paidByUser} onChange={(e)=>setPaidByUser(Number(e.target.value) > bill ? paidByUser:(e.target.value))}/>

   <label>🧑‍🤝‍🧑 {selectedfriend.name} expenses</label>
   <input type='text' disabled value={paidbyfriend}/>
  
  <label>🧑‍🤝‍🧑 Who is paying the Bill</label>
  <select value={whoIsPaying} onChange={(e)=>setWhoIsPaying(e.target.value)}>
    <option value='user'>you</option>
    <option value='friend'>{selectedfriend.name}</option>

  </select>

   <Button>Split Bill</Button>
  </form>)
}