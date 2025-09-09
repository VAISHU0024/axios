import { Button } from 'react-bootstrap';


import { useEffect, useState } from 'react';
function Database() {
  //create a state
  const [users,setUsers]=useState([]);

  //To add new Data
  const[newName,setNewName]=useState("");
  const[newAge,setNewAge]=useState("");
  const[newCity,setNewCity]=useState("");
  // const[newCity,setNewCity]=useState("");
  // const[newStreet,setNewStreet]=useState("");

  //TO Edit
  const[editingId,setEditingId]=useState(null);
  


  //create useEffect
  useEffect(()=>{
    fetch('http://localhost:3000/users')
    .then((response)=>response.json())
    .then((data)=>setUsers(data))
  },[])

  function addUser(){
    const name=newName.trim();//trim is used to remove unwanted spaces
    const age=newAge.trim();
    const city=newCity.trim();
    // const city=newCity.trim();
    // const street=newStreet.trim();


    if(name && age && city){
      fetch('http://localhost:3000/users',
        {
          method:"POST",
          body: JSON.stringify(
            {
              name,
              age,
              city,
              // address:{city,street}
            }
          ),
          headers:{
            "Content-Type":"application/json;charset=utf-8"
          }
        }
      )
      .then((response) => response.json())
      .then(data =>{ setUsers([...users,data])
        alert("User Added Succesfully!");
        setNewName("");
        setNewAge("");
        setNewCity("");
        // setNewCity("");
        // setNewStreet("");
      })
    }
  }

  //Fill form values of Edit ID
  function startEdit(user){
    setEditingId(user.id);
    setNewName(user.name || "");
    setNewAge(user.age || "");
    setNewCity(user.city || "");
  }

  //update(PUT)
  function updateUser(){
    const name=newName.trim();
    const age=newAge.trim();
    const city=newCity.trim();

    if(!editingId || !name || !age || !city)
      return;
    fetch(`http://localhost:3000/users/${editingId}`,

      {
        method: "PUT",
        headers: {"Content-Type":"application/json;charset=utf-8"},
        body: JSON.stringify({name,age,city})
      }
    )
    .then((response) => response.json())
    .then((updated) => {
      setUsers((prev) =>  
        prev.map((u) =>
          u.id === editingId ? 
      {
        ...u,
        name,
        age,
        city
      }
      : u
        )
      );
      alert("User Updated Successfully!...");
      cancelEdit();
    }
  )
  .catch(() => alert(" Oops! Update Failed..."))


  }

  //cancel 
  function cancelEdit(){
    setEditingId(null);
    setNewName("");
    setNewAge("");
    setNewCity("");
  }

  //To delete
  function deleteUser(id){
    if (!window.confirm("Do you want to Delete"))
      return;
      fetch(`http://localhost:3000/users/${id}`,
      {
        method: "DELETE"
      }
    )
    .then(() => {
      setUsers((prev) => 
        prev.filter((u) => u.id!==id));
      alert("User Deleted Successfully!")
    })
    .catch(() => alert("Oops! User delete failed..."))
  }

  return (
  <table class="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>City</th>
        <th>Address</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {users.map(
        (user) => 
      <tr key={user.id}>
      <td>{user.id}</td>
      <td>{user.name}</td>
      <td>{user.age}</td>
      <td>{user.city}</td>
      {/* <td>{user.address.city},{user.address.street}</td> */}
      <td>
        <Button variant='info' onClick={() => startEdit(user)}>Edit</Button>  
        <Button variant='danger' onClick={() => deleteUser(user.id)}>Delete</Button>
      </td>
    </tr>
  )
  }
    </tbody>
    <tfoot>
      <tr>
        <td></td>
        <td><input type='text' placeholder='Enter Name' value={newName} onChange={(e) => setNewName(e.target.value)}/></td>
        <td><input type='number' placeholder='Enter age' value={newAge} onChange={(e) => setNewAge(e.target.value)}/></td>
        <td><input type='text' placeholder='Enter City'value={newCity} onChange={(e) => setNewCity(e.target.value)} /></td>
        {/* <td><input type='text' placeholder='Enter City' value={newCity} onChange={(e) => setNewCity(e.target.value)}></input>
        <input type='text' placeholder='Enter Street' value={newStreet} onChange={(e) => setNewStreet(e.target.value)}></input></td> */}
        

        <td>
          {editingId ? ( 
            <>
            <Button variant='warning' onClick={updateUser}>Update user</Button>
            <Button variant='danger' onClick={cancelEdit}>Cancel</Button>
            </>
          ) : ( 
            <td><Button variant='success' onClick={addUser}>Add User</Button></td>
          ) }
        </td>
      </tr>
    </tfoot>
    
  </table>
  );
}

export default Database;