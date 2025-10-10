import { softDeleteUser } from "@/utils/api";
import { Alert, Button } from "@mui/material";
import { useState } from "react";
interface DeleteUserButtonProps {
  userId: number;
  onDelete: (userId: number) => void;
}
const DeleteUserButton: React.FC<DeleteUserButtonProps> = ({
  userId,
  onDelete,
}) => {
  const [error, setError] = useState<string>("");
  const deleteUser = async () => {
    try {
    const confirmed = confirm("本当にこのユーザーを削除しますか？");
    if(!confirmed){
        return
    }
      await softDeleteUser(userId);
      onDelete(userId);
    } catch (err) {
      setError("ユーザーの削除に失敗しました。");
    }
  };
  return (
    <>
      {error && <Alert severity="error">{error}</Alert>}
      <Button onClick={deleteUser} size="small" color="error">
        削除
      </Button>
    </>
  );
};
export default DeleteUserButton;