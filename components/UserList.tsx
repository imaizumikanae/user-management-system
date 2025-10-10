import { User } from "../types/User";
import React from "react";
import UserCard from "./UserCard";
import { useState } from "react";

interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  const [displayUsers, setDisplayUsers] = useState<User[]>(users);

  const handleDelete = (userId: number) => {
    setDisplayUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== userId)
    );
  };

  return (
    <>
      {displayUsers.map((user) => {
        return <UserCard key={user.id} user={user} onDelete={handleDelete} />;
      })}
    </>
  );
};

export default UserList;
