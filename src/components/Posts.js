import { useEffect, useState } from 'react';
function Posts() {
  //create a state
  const [Posts,setPosts]=useState([]);

  //create useEffect
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response)=>response.json())
    .then((data)=>setPosts(data))
  },[])
  return (
  <table class="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Body</th>
      </tr>
    </thead>
    <tbody>
      {Posts.map(
        (user) => 
      <tr key={user.id}>
      <tr>{user.id}</tr>
      <td>{user.title}</td>
      <td>{user.body}</td>
    </tr>
  )
  }
    </tbody>
    
  </table>
  );
}

export default Posts;