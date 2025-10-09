import React from "react";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { TextField, Box, Typography,  } from "@mui/material";
import { createUser } from "../utils/api";

interface RegisterFormInputs {
  name: string;
  email: string;
  role: string;
}

interface RegisterFormProps {
  onSuccess?: () => void;
  onError?: (error: any) => void;
  disabled?: boolean;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onError,
  disabled,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormInputs>();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      const user = await createUser(data);
      console.log("登録成功:", user);
      onSuccess?.();
    } catch (error) {
      console.error("登録エラー:", error);
      onError?.(error);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        新規登録
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="名前" placeholder="名前" />
          )}
        />
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="メール" placeholder="メール" />
          )}
        />
        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="役割" placeholder="役割" />
          )}
        />
      </form>
    </Box>
  );
};

export default RegisterForm;
