import { User } from "../types/User";

interface UserCardProps {
  user: User;
  onDelete: (userId: number) => void;
}
const UserCard: React.FC<UserCardProps> = () => {

  return (
    <>
    </>
  );
};
export default UserCard;
