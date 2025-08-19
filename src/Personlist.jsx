
import React, { useEffect } from 'react'
import personcard from './personcard';
import axios from 'axios';
const personlist = () => {
    const [persons, setpersons] = usestate([
        {

        }
    ]);
    useEffect(() => {
        axios
        .get("https://jsonplaceholder.typicode.com/users")
        .then((res) => setpersons(res.data));
    },[]);
// npm install axios
  return (
    <div>
        {persons.map((el) => (
            <personcard el={el}/>
        ))}
    </div>
  )
}

export default personlist