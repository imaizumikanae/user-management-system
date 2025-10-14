import React from "react";
import { Modal, Box, Typography, Button, SxProps, Theme } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

interface CustomModalProps {
  open: boolean;
  title: string;
  content: string;
  onClose: () => void;
  onConfirm?: () => void;
  type?: "delete" | "add";
  //sx?: SxProps;
  animationStyle?: SxProps;
}

const style: SxProps = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  // bgcolor: "background.paper",
  borderRadius: "8px",
  boxShadow: 24,
  p: 4,
  transition: "all 0.3s ease-out",
};

const CustomModal: React.FC<CustomModalProps> = ({
  open,
  title,
  content,
  onClose,
  onConfirm,
  type,
  //sx,
  animationStyle,
}) => {
  const renderIcon = () => {
    switch (type) {
      case "delete":
        return <DeleteIcon sx={{ mr: 1, color: "red" }} />;
      case "add":
        return <AddIcon sx={{ mr: 1, color: "green" }} />;
      default:
        return null;
    }
  };
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2" gutterBottom>
          {renderIcon()}
          {title}
        </Typography>
        <Typography sx={{ mt: 2 }}>{content}</Typography>
        <Box sx={{ mt: 4, display: "flex", justifyContent: "flex-end" }}>
          <Button onClick={onClose} sx={{ mr: 2 }}>
            キャンセル
          </Button>
          {onConfirm && (
            <Button variant="contained" color="primary" onClick={onConfirm}>
              確認
            </Button>
          )}
        </Box>
      </Box>
    </Modal>
  );
};

export default CustomModal;
