import { useEffect, useState } from "react";
import api from "../Api/axios";
import UserCard from "../Components/UserCard";

export default function Dashboard({ setUser }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/user/alldata").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {users.map((user) => (
        <UserCard
          key={user._id}
          user={user}
          onClick={setUser ? () => setUser(user) : undefined}
        />
      ))}
    </div>
  );
}
