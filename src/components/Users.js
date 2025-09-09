import { Button } from 'react-bootstrap';


import { useEffect, useState } from 'react';
function Users() {
  //create a state
  const [users,setUsers]=useState([]);

  //To add new Data
  const[newName,setNewName]=useState("");
  const[newEmail,setNewEmail]=useState("");
  const[newWebsite,setNewWebsite]=useState("");
  // const[newCity,setNewCity]=useState("");
  // const[newStreet,setNewStreet]=useState("");

  //TO Edit
  const[editingId,setEditingId]=useState(null);
  


  //create useEffect
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response)=>response.json())
    .then((data)=>setUsers(data))
  },[])

  function addUser(){
    const name=newName.trim();//trim is used to remove unwanted spaces
    const email=newEmail.trim();
    const website=newWebsite.trim();
    // const city=newCity.trim();
    // const street=newStreet.trim();


    if(name && email && website ){
      fetch('https://jsonplaceholder.typicode.com/users',
        {
          method:"POST",
          body: JSON.stringify(
            {
              name,
              email,
              website,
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
        setNewEmail("");
        setNewWebsite("");
        // setNewCity("");
        // setNewStreet("");
      })
    }
  }

  //Fill form values of Edit ID
  function startEdit(user){
    setEditingId(user.id);
    setNewName(user.name || "");
    setNewEmail(user.email || "");
    setNewWebsite(user.website || "");
  }

  //update(PUT)
  function updateUser(){
    const name=newName.trim();
    const email=newEmail.trim();
    const website=newWebsite.trim();

    if(!editingId || !name || !email || !website)
      return;
    fetch(`https://jsonplaceholder.typicode.com/users/2/${editingId}`,

      {
        method: "PUT",
        headers: {"Content-Type":"application/json;charset=utf-8"},
        body: JSON.stringify({name,email,website})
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
        email,
        website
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
    setNewEmail("");
    setNewWebsite("");
  }

  //To delete
  function deleteUser(id){
    if (!window.confirm("Do you want to Delete"))
      return;
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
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
        <th>Email</th>
        <th>Website</th>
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
      <td>{user.email}</td>
      <td>{user.website}</td>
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
        <td><input type='email' placeholder='Enter Email' value={newEmail} onChange={(e) => setNewEmail(e.target.value)}/></td>
        <td><input type='text' placeholder='Enter Website'value={newWebsite} onChange={(e) => setNewWebsite(e.target.value)} /></td>
        {/* <td><input type='text' placeholder='Enter City' value={newCity} onChange={(e) => setNewCity(e.target.value)}></input>
        <input type='text' placeholder='Enter Street' value={newStreet} onChange={(e) => setNewStreet(e.target.value)}></input></td> */}
        {/* <td><Button variant='success' onClick={addUser}>Add User</Button></td> */}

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

export default Users;