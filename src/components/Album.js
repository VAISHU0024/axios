import { Button } from 'react-bootstrap';


import { useEffect, useState } from 'react';
function Albums() {
  //create a state
  const [Albums,setAlbums]=useState([]);

  //create useEffect
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/albums')
    .then((response)=>response.json())
    .then((data)=>setAlbums(data))
  },[])
  return (
  <table class="table">
    <thead>
      <tr>
        <th>userID</th>
        <th>ID</th>
        <th>Title</th>
      </tr>
    </thead>
    <tbody>
      {Albums.map(
        (user) => 
      <tr key={user.id}>
      <td>{user.userId}</td>
      <td>{user.id}</td>
      <td>{user.title}</td>
      <td>
        <Button variant='info'>Edit</Button>
        <Button variant='success'>Submit</Button>
      </td>
    </tr>
  )
  }
    </tbody>
    
  </table>
  );
}

export default Albums;