import React from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NDRF_SIGNUP() {
  const navigate = useNavigate();

  const handleSignup = () => {
    // ✅ Here you would send signup data to backend
    navigate("/ndrf"); // After signup, redirect to login
  };

  return (
    <Box
      sx={{
        height: "100vh",
        backgroundImage: "url('./Page Designs/NDRF_RESCUE.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        pt: 4,
      }}
    >
      {/* Header with "Already a user? Login" */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          pr: 4,
          mt: 2,
        }}
      >
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate("/ndrf")}
          underline="hover"
          sx={{ color: "white", fontWeight: "bold" }}
        >
          Already a user? Login
        </Link>
      </Box>

      {/* Signup Form */}
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: "rgba(255,255,255,0.95)",
          }}
        >
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            NDRF Signup
          </Typography>
          <TextField fullWidth label="Full Name" margin="normal" />
          <TextField fullWidth label="Badge ID" margin="normal" />
          <TextField fullWidth label="Email" margin="normal" />
          <TextField fullWidth label="Phone Number" margin="normal" />
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
          />

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              py: 1.3,
              fontWeight: "bold",
              backgroundColor: "#0d47a1",
              "&:hover": { backgroundColor: "#08306b" },
            }}
            onClick={handleSignup}
          >
            SIGN UP
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
