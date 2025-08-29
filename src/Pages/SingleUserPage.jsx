import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function SingleUserPage() {
  const [loading, SetLoding] = useState(false);
  const [error, SetError] = useState(false);
  const [user, SetUser] = useState({});

  const val = useParams();
  // console.log(val); {user_id:1}

  useEffect(() => {
    fetchAndUpdateData(`https://reqres.in/api/users/${val.user_id}`);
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
      console.log("data", data);
      SetUser(data);
      console.log("user", user);
      SetLoding(false);
    } catch (error) {
      SetError(true);
      SetLoding(false);
    }
  };

  if (loading) {
    return <h1>Loading ....</h1>;
  }

  if (error) {
    return <h1>Something went wrong ....</h1>;
  }
  // const data = {
  //   data: {
  //     id: 2,
  //     email: "janet.weaver@reqres.in",
  //     first_name: "Janet",
  //     last_name: "Weaver",
  //     avatar: "https://reqres.in/img/faces/2-image.jpg",
  //   },
  //   support: {
  //     url: "https://contentcaddy.io?utm_source=reqres&utm_medium=json&utm_campaign=referral",
  //     text: "Tired of writing endless social media content? Let Content Caddy generate it for you.",
  //   },
  // };
  return (
    <div style={{ border: "1px solid black", padding: "20px", margin: "20px" }}>
      <h2>ID: {user?.data?.id}</h2>
      <h3>{`Name: ${user?.data?.first_name} ${user?.data?.last_name}`}</h3>
      <img src={user?.data?.avatar} alt="" />
      <p>
        <b>Email:</b>
        {user?.data?.email}
      </p>
      <p>Summary: {user?.support?.text}</p>
    </div>
  );
}

export default SingleUserPage;
