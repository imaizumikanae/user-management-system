import type { Meta, StoryObj } from "@storybook/react";
import EditUserForm from "./EditUserForm";

const meta: Meta<typeof EditUserForm> = {
  title: "Components/EditUserForm",
  component: EditUserForm,
};

export default meta;

type Story = StoryObj<typeof EditUserForm>;

export const Default: Story = {
  args: {
    onSuccess: () => alert("編集が成功しました！"),
    onError: (error) => alert("エラーが発生しました: " + error),
    userId: 1,
  },
};
