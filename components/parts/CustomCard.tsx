import React from "react";
import { Card, CardContent, Typography, CardActions, SxProps, Theme } from "@mui/material";

interface CustomCardProps {
  title: string;
  description: React.ReactNode;
  actions?: React.ReactNode;
  sx?: SxProps<Theme>;
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  actions,
  sx
}) => {
  return (
    <Card sx={{ minWidth: 275, mb: 2, ...sx }}>
      <CardContent>
        <Typography>{title}</Typography>
        {description}
      </CardContent>
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  );
};

export default CustomCard;
