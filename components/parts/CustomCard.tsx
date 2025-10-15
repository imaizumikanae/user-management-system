import React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  SxProps,
  Theme,
} from "@mui/material";

interface CustomCardProps {
  id: number;
  title: string;
  description: React.ReactNode;
  actions?: React.ReactNode;
  sx?: SxProps<Theme>;
}

const CustomCard: React.FC<CustomCardProps> = ({
  id,
  title,
  description,
  actions,
  sx,
}) => {
  const backgroundColor = id % 2 === 0 ? "#f5f5f5" : "#ffffff";

  return (
    <Card
      sx={{
        minWidth: 275,
        mb: 2,
        backgroundColor,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        },
        ...sx,
      }}
    >
      <CardContent>
        <Typography>{title}</Typography>
        {description}
      </CardContent>
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  );
};

export default CustomCard;
