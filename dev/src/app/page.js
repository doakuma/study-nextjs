"use client";

import Image from "next/image";
import {
  Box,
  Card,
  CardContent,
  Container,
  styled,
  Typography,
} from "@mui/material";

export default function Home() {
  return (
    <StyledContainer maxWidth="lg">
      <Box>
        <Card>
          <CardContent>
            <Typography variant="h3" component="h1" gutterBottom>
              Next.js + Mui
            </Typography>
            <Typography variant="body" component="p">
              Material-UI와 함께 Next.js를 학습해보자!
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </StyledContainer>
  );
}

const StyledContainer = styled(Container)(({ theme }) => ({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
}));
