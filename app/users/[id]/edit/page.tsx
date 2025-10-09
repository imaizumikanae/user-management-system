"use client";
import React from "react";
import EditUserForm from "../../../../components/EditUserForm";
import { useParams, useRouter } from "next/navigation";
import { Typography, Box } from "@mui/material";

const EditUserPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();

  const userId = Number(params.id);

  const onSuccess = () => {
    router.push("/users");
  };

  const onError = (error: any) => {
    alert("エラーが発生しました: " + error);
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        ユーザー編集
      </Typography>
      <EditUserForm userId={userId} onSuccess={onSuccess} onError={onError} />
    </Box>
  );
};

export default EditUserPage;
