import { useEffect, useState } from 'react';
function Todos() {
  //create a state
  const [Todos,setTodos]=useState([]);

  //create useEffect
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/Todos')
    .then((response)=>response.json())
    .then((data)=>setTodos(data))
  },[])
  return (
  <table class="table">
    <thead>
      <tr>
        <th>userID</th>
        <th>ID</th>
        <th>Title</th>
        <th>Completed</th>
      </tr>
    </thead>
    <tbody>
      {Todos.map(
        (user) => 
      <tr key={user.id}>
        <td>{user.userId}</td>
        <td>{user.id}</td>
        <td>{user.title}</td>
        <td>{String(user.completed)}</td>
    </tr>
  )
  }
    </tbody>
    
  </table>
  );
}

export default Todos;