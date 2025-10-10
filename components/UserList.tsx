import { User } from "../types/User";
import React from "react";
import UserCard from "./UserCard";
interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  return (
    <>
      {users.map((user) => {
        return <UserCard key={user.id} user={user} />;
      })}
    </>
  );
};

export default UserList;
