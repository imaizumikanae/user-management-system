import { User } from "../types/User";
import React from "react";
import { useState } from "react";
import CustomCard from "./parts/CustomCard";
import { Alert, Button, Card, Link, Typography } from "@mui/material";
import CustomButton from "./parts/CustomButton";
import { softDeleteUser } from "@/utils/api";

interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  const [displayUsers, setDisplayUsers] = useState<User[]>(users);
  const [error, setError] = useState<string>("");

  const deleteUser = async (id: number) => {
    try {
      const confirmed = confirm("本当にこのユーザーを削除しますか？");
      if (!confirmed) {
        return;
      }
      await softDeleteUser(id);
      onDelete(id);
    } catch (err) {
      setError("ユーザーの削除に失敗しました。");
    }
  };

  const onDelete = (userId: number) => {
    setDisplayUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== userId)
    );
  };

  return (
    <>
      {displayUsers.map((user) => (
        <CustomCard
          title={user.name}
          description={
            <>
              <Typography color="text.secondary">{user.email}</Typography>
              <Typography variant="body2">役割: {user.role}</Typography>
            </>
          }
          actions={
            <>
              <Button
                size="small"
                component={Link}
                href={`/users/${user.id}/edit`}
              >
                編集
              </Button>
              <Button
                size="small"
                component={Link}
                href={`/users/${user.id}/details`}
              >
                詳細
              </Button>

              {error && <Alert severity="error">{error}</Alert>}

              <CustomButton
                variantType="danger"
                size="small"
                onClick={() => deleteUser(user.id)}
              >
                削除
              </CustomButton>
            </>
          }
        />
      ))}
    </>
  );
};

export default UserList;
