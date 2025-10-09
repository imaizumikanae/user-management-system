"use client";

import React, { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { TextField, Button, Box, Typography, Alert } from "@mui/material";
import { fetchUserById, updateUser } from "../utils/api";

interface EditUserFormInputs {
  name: string;
  email: string;
  role: string;
}

interface EditUserFormProps {
  onSuccess?: () => void;
  onError?: (error: any) => void;
  userId: number;
}

const EditUserForm: React.FC<EditUserFormProps> = ({
  userId,
  onSuccess,
  onError,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditUserFormInputs>();

  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<boolean>(false);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await fetchUserById(userId);
        if (!user) {
          setError("ユーザー情報が見つかりません。");
          return;
        }
        reset({
          name: user.name,
          email: user.email,
          role: user.role,
        });
      } catch (err) {
        console.error(err);
        setError("ユーザー情報の取得に失敗しました。");
      }
    };

    loadUser();
  }, [userId]);

  const onSubmit: SubmitHandler<EditUserFormInputs> = async (data) => {
    try {
      await updateUser(userId, {
        name: data.name,
        email: data.email,
        role: data.role,
      });
      setSuccess(true);
      setError(null);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError("ユーザーの編集に失敗しました。" + err);
      setSuccess(false);
      if (onError) onError(err);
    }
  };
  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">編集が完了しました。</Alert>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          InputLabelProps={{ shrink: true }}
          label="名前"
          variant="outlined"
          fullWidth
          margin="normal"
          {...register("name", { required: "名前は必須です。" })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        <TextField
          InputLabelProps={{ shrink: true }}
          label="メール"
          variant="outlined"
          type="email"
          fullWidth
          margin="normal"
          {...register("email", {
            required: "メールは必須です。",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "有効なメールアドレスを入力してください。",
            },
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          InputLabelProps={{ shrink: true }}
          label="役割"
          variant="outlined"
          fullWidth
          margin="normal"
          {...register("role", { required: "ロール設定は必須です。" })}
          error={!!errors.role}
          helperText={errors.role?.message}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
        >
          更新
        </Button>
      </form>
    </Box>
  );
};

export default EditUserForm;
