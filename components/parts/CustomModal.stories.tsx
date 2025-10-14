import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import CustomModal from "./CustomModal";
import CustomButton from "../../components/parts/CustomButton";
import { Box } from "@mui/material";

const meta: Meta<typeof CustomModal> = {
  title: "Components/Parts/CustomModal",
  component: CustomModal,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof CustomModal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    const animationStyle = {
      transition: "all 0.3s ease-out",
      transform: open ? "translate(-50%, -50%) scale(1)" : "translate(-50%, -60%) scale(0.8)",
      opacity: open ? 1 : 0,
    };

    return (
      <Box>
        <CustomButton variantType="primary" onClick={() => setOpen(true)}>
          モーダルを開く
        </CustomButton>
        <CustomModal
          open={open}
          title="確認"
          type="delete"
          content="本当に実行しますか？"
          onClose={() => setOpen(false)}
          onConfirm={() => {
            alert("クリックされました！");
            setOpen(false);
          }}
          animationStyle={animationStyle}
        />
      </Box>
    );
  },
};
