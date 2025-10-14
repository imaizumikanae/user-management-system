import type { Meta, StoryObj } from "@storybook/react";
import CustomButton from "../../components/parts/CustomButton";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";

const meta: Meta<typeof CustomButton> = {
  title: "Components/Parts/CustomButton",
  component: CustomButton,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof CustomButton>;

export const Primary: Story = {
  args: {
    variantType: "primary",
    children: "Primary Button",
    startIcon: <VisibilityIcon />,
  },
};

export const Secondary: Story = {
  args: {
    variantType: "secondary",
    children: "Secondary Button",
    startIcon: <EditIcon />,
  },
};

export const Danger: Story = {
  args: {
    variantType: "danger",
    children: "Danger Button",
    startIcon: <DeleteIcon />,
    sx: {
      background: "linear-gradient(45deg, #ff6b6b, #ffcc00)",
      "&:hover": {
        transform: "scale(1.05)",
        background: "linear-gradient(45deg, #7070beff, #2b8d38ff)",
        backgroundColor: "#ffe066cc",
      },
    },
  },
};
