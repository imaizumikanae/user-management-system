"use client";

import React from "react";
import RegisterForm from "../../components/RegisterForm";
import { Typography, Box } from "@mui/material";
import { useRouter } from "next/navigation";

const RegisterPage: React.FC = () => {
  const router = useRouter();

  const onSuccess = () => {
    router.push("/users");
  };

  const onError = (error: any) => {
    alert("エラーが発生しました: " + error);
  };

  return (
    <>
      <Box>
        <Typography variant="h4">新規ユーザー登録</Typography>
        <RegisterForm onSuccess={onSuccess} onError={onError} />
      </Box>
    </>
  );
};

export default RegisterPage;
