import type { Meta, StoryObj } from "@storybook/react";
import UserList from "./UserList";
import { User } from "../types/User";

const meta: Meta<typeof UserList> = {
  title: "Components/UserList",
  component: UserList,
};

export default meta;

type Story = StoryObj<typeof UserList>;

const sampleUsers: User[] = [
  {
    id: 1,
    name: "sample1:山田",
    email: "sample@gmail.com",
    role: "主任",
    deleted: false,
  },
  {
    id: 2,
    name: "sample2:田中",
    email: "sample@gmail.com",
    role: "課長",
    deleted: false,
  },
  {
    id: 3,
    name: "sample3:坂本",
    email: "sample@gmail.com",
    role: "部長",
    deleted: false,
  },
];

export const Default: Story = {
  args: {
    users: sampleUsers,
  },
};
