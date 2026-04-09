import { useEffect, useState } from "react";

function Profile() {
  const [data, setData] = useState(null);
  const user = localStorage.getItem("user");

  useEffect(() => {
    if (!user) {
      window.location.href = "/";
      return;
    }

    fetch(`http://localhost:8080/api/profile/${user}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to load profile");
        }
        return res.text();
      })
      .then(text => {
        if (!text) {
          setData(null);
          return;
        }
        const parsed = JSON.parse(text);
        setData(parsed);
      })
      .catch(err => console.error(err));

  }, [user]);

  return (
    <div>
      <h2>Profile Page</h2>

      {data ? (
        <p>Username: {data.username}</p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Profile;
