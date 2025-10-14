import { User } from "../types/User";
import React from "react";
import { useState } from "react";
import CustomCard from "./parts/CustomCard";
import { Alert, Button, Link, Typography } from "@mui/material";
import CustomButton from "./parts/CustomButton";
import { softDeleteUser } from "@/utils/api";
import CustomModal from "./parts/CustomModal";

interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  const [displayUsers, setDisplayUsers] = useState<User[]>(users);
  const [error, setError] = useState<string>("");
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [targetUserId, setTargetUserId] = useState<number | null>(null);

  const deleteUser = async (id: number) => {
    setTargetUserId(id);
    setModalOpen(true);
  };

  const onDelete = (userId: number) => {
    setDisplayUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== userId)
    );
  };

  const confirm = async () => {
    if (targetUserId === null) return;

    try {
      await softDeleteUser(targetUserId);
      onDelete(targetUserId);
    } catch (err) {
      setError("ユーザーの削除に失敗しました。");
    } finally {
      setModalOpen(false);
      setTargetUserId(null);
    }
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
      <CustomModal
        open={modalOpen}
        title="確認"
        type="delete"
        content="本当に削除しますか？"
        onClose={() => setModalOpen(false)}
        onConfirm={confirm}
      />
    </>
  );
};

export default UserList;
