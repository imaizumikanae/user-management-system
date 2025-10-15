import { User } from "../types/User";
import React from "react";
import { useState } from "react";
import CustomCard from "./parts/CustomCard";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";

import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  Link,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import CustomButton from "./parts/CustomButton";
import { softDeleteUser } from "@/utils/api";
import CustomModal from "./parts/CustomModal";

interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  const [displayUsers, setDisplayUsers] = useState<User[]>(users);
  const [error, setError] = useState<string>("");
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [targetUserId, setTargetUserId] = useState<number | null>(null);
  const [idFilter, setIdFilter] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | "none">("none");

  const idOptions = Array.from(new Set(users.map((u) => u.id)));
  const roleOptions = Array.from(new Set(users.map((u) => u.role)));

  React.useEffect(() => {
    let filtered = users;

    if (idFilter) {
      filtered = filtered.filter((u) => u.id.toString() === idFilter);
    }

    if (roleFilter) {
      filtered = filtered.filter((u) => u.role === roleFilter);
    }

    if (sortOrder !== "none") {
      filtered = [...filtered].sort((a, b) =>
        sortOrder === "asc" ? a.id - b.id : b.id - a.id
      );
    }

    setDisplayUsers(filtered);
  }, [idFilter, roleFilter, sortOrder, users]);

  const deleteUser = async (id: number) => {
    setTargetUserId(id);
    setModalOpen(true);
  };

  const onDelete = (userId: number) => {
    setDisplayUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== userId)
    );
  };

  const confirm = async () => {
    if (targetUserId === null) return;

    try {
      await softDeleteUser(targetUserId);
      onDelete(targetUserId);
    } catch (err) {
      setError("ユーザーの削除に失敗しました。");
    } finally {
      setModalOpen(false);
      setTargetUserId(null);
    }
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) =>
      prev === "none" || prev === "desc" ? "asc" : "desc"
    );
  };

  const hoverEffects = {
    position: "relative",
    overflow: "hidden",
    "& .rotate-icon": {
      transition: "transform 0.8s ease",
      zIndex: 1,
    },
    "&:hover .rotate-icon": {
      transform: "rotate(180deg)",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      top: "50%",
      left: "50%",
      width: 0,
      height: 0,
      background: "rgba(0,0,0,0.15)",
      borderRadius: "50%",
      transform: "translate(-50%, -50%)",
      transition: "width 0.4s ease, height 0.4s ease, opacity 0.4s ease",
      opacity: 0,
      pointerEvents: "none",
      zIndex: 0,
    },
    "&:hover::after": {
      width: "300%",
      height: "300%",
      opacity: 1,
    },
  };

  return (
    <>
      <Box mb={3}>
        <Typography variant="h6" gutterBottom>
          ユーザー検索
        </Typography>

        <Box display="flex" gap={2} alignItems="center" mb={2}>
          <FormControl variant="standard" size="small" sx={{ minWidth: 100 }}>
            <InputLabel shrink>ID</InputLabel>
            <Select
              value={idFilter}
              onChange={(e) => setIdFilter(e.target.value)}
              displayEmpty
              renderValue={(selected) => {
                if (selected === "") {
                  return "all";
                }
                return selected;
              }}
            >
              {" "}
              <MenuItem value="">all</MenuItem>
              {idOptions.map((id) => (
                <MenuItem key={id} value={id.toString()}>
                  {id}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl variant="standard" size="small" sx={{ minWidth: 120 }}>
            <InputLabel shrink>役職</InputLabel>
            <Select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              displayEmpty
              renderValue={(selected) => (selected === "" ? "all" : selected)}
            >
              <MenuItem value="">all</MenuItem>
              {roleOptions.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="outlined"
            sx={{ color: "black", borderColor: "black" }}
            onClick={toggleSortOrder}
          >
            {sortOrder === "asc" ? "↓ ID: 降順 ↓" : "↑ ID: 昇順 ↑"}
          </Button>
        </Box>
      </Box>

      {displayUsers.map((user) => (
        <CustomCard
          key={user.id}
          title={user.name}
          description={
            <>
              <Typography color="text.secondary">{user.email}</Typography>
              <Typography variant="body2">役割: {user.role}</Typography>
            </>
          }
          actions={
            <>
              <CustomButton
                size="small"
                component={Link}
                href={`/users/${user.id}/edit`}
                startIcon={<EditIcon className="rotate-icon" />}
                sx={hoverEffects}
              >
                編集
              </CustomButton>
              <CustomButton
                size="small"
                component={Link}
                href={`/users/${user.id}/details`}
                startIcon={<VisibilityIcon className="rotate-icon" />}
                sx={{
                  "& .rotate-icon": {
                    transition: "transform 1s ease",
                  },
                  "&:hover .rotate-icon": {
                    transform: "rotate(180deg)",
                  },
                }}
              >
                詳細
              </CustomButton>

              {error && <Alert severity="error">{error}</Alert>}

              <CustomButton
                variantType="danger"
                size="small"
                onClick={() => deleteUser(user.id)}
                startIcon={<DeleteIcon className="rotate-icon" />}
                sx={{
                  "& .rotate-icon": {
                    transition: "transform 1s ease",
                  },
                  "&:hover .rotate-icon": {
                    transform: "rotate(180deg)",
                  },
                }}
              >
                削除
              </CustomButton>
            </>
          }
        />
      ))}

      <CustomModal
        open={modalOpen}
        title="確認"
        type="delete"
        content="本当に削除しますか？"
        onClose={() => setModalOpen(false)}
        onConfirm={confirm}
      />
    </>
  );
};

export default UserList;
