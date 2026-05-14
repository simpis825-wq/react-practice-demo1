import React, { useState } from 'react'

function Dashboard() {
  let [protectedData, setProtectedData] = useState("");

  const getProtectedData = async () => {
    let token = localStorage.getItem("token");
    const res = await fetch("", {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 200) {
      //extract message
      let { message } = await res.json();
      setProtectedData(message);
   }
  }
  return (
    <div>
      <button onClick={getProtectedData}>submit</button>
      <p>{protectedData}</p>
    </div>
  )
}

export default Dashboard
