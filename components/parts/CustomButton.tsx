import React from "react";
import { Button, ButtonProps } from "@mui/material";

interface CustomButtonProps extends ButtonProps {
  variantType?: "primary" | "secondary" | "danger";
}

const CustomButton: React.FC<CustomButtonProps> = ({
  variantType = "primary",
  sx,
  ...props
}) => {
  let color: ButtonProps["color"] = "primary";

  switch (variantType) {
    case "secondary":
      color = "secondary";
      break;
    case "danger":
      color = "error";
      break;
    case "primary":
    default:
      color = "primary";
      break;
  }

  return (
    <>
      <Button
        color={color}
        variant="outlined"
        {...props}
        sx={{ ...sx, transition: "transform 0.2s, background-color 0.3s", overflow: "visible" }}
      ></Button>
    </>
  );
};

export default CustomButton;
