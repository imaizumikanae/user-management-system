import { Button } from "@mui/material";
interface DeleteUserButtonProps {
  userId: number;
  onDelete: (userId: number) => void;
}
const DeleteUserButton: React.FC<DeleteUserButtonProps> = ({}) => {
  return (
    <>
      <Button size="small" color="error">
        削除
      </Button>
    </>
  );
};
export default DeleteUserButton;
