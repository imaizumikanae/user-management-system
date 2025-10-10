import { Box, Card, CardContent, Typography } from "@mui/material";
import { User } from "../types/User";
import { fetchUserById } from "../utils/api";
import { useState, useEffect } from "react";

interface UserDetailsProps {
  userId: number;
}

const UserDetails: React.FC<UserDetailsProps> = ({ userId }) => {
  const [user, setUser] = useState<User>();
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await fetchUserById(userId);
        if (!data) {
          setError("ユーザーが見つかりません。");
        } else {
          setUser(data);
        }
      } catch (err) {
        setError("ユーザーの取得に失敗しました。");
      }
    };

    loadUser();
  }, [userId]);

  return (
    <Box sx={{ mt: 5, px: 5 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
        ユーザー詳細
      </Typography>

      <Card
        sx={{
          maxWidth: 600,
          p: 2,
          borderRadius: 2,
          boxShadow: 1,
        }}
      >
        <CardContent>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>名前:</strong> {user?.name}
          </Typography>
          <Typography variant="body1" sx={{ mb: 1 }}>
            <strong>メール:</strong> {user?.email}
          </Typography>
          <Typography variant="body1">
            <strong>役割:</strong> {user?.role}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserDetails;
