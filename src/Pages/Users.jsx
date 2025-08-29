import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";

// Navigate componets, anchor
function Users() {
  const [loading, SetLoding] = useState(false);
  const [error, SetError] = useState(false);
  const [users, SetUsers] = useState([]);
  // var auth = false;

  useEffect(() => {
    fetchAndUpdateData("https://reqres.in/api/users");
  }, []);

  const getData = (url) => {
    return fetch(url, {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    }).then((res) => res.json());
  };

  const fetchAndUpdateData = async (url) => {
    try {
      SetLoding(true);
      let data = await getData(url);
      console.log(data);
      SetUsers(data.data);
      SetLoding(false);
    } catch (error) {
      SetError(true);
      SetLoding(false);
    }
  };

  if (loading) {
    return <h1>Loading ....</h1>;
  }

  // if (!auth) {
  //   return <Navigate to="/login" />;
  // }

  if (error) {
    return <h1>Something went wrong ....</h1>;
  }

  return (
    <>
      {users.map((user) => (
        <div
          style={{ border: "1px solid black", padding: "20px", margin: "20px" }}
        >
          <p>{`${user.first_name} ${user.last_name}`}</p>
          <img src={user.avatar} alt={user.first_name} />
          <p>ID: {user.id}</p>
          <Link to={`/user/${user.id}`}>More Info</Link>
        </div>
      ))}
    </>
  );
}

export default Users;
