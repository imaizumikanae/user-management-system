"use client";
import React from "react";
import { useParams } from "next/navigation";
import UserDetails from "@/components/UserDetails";

interface UserDetailsProps {
  userId: number;
}

const UserDetailsPage: React.FC<UserDetailsProps> = () => {
  const params = useParams();

  const userId = Number(params.id);

  return (
    <>
      <UserDetails userId={userId} />
    </>
  );
};

export default UserDetailsPage;
