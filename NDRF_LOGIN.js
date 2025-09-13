import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Paper,
  TextField,
  Typography,
  Link,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NDRF_LOGIN() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/NDRF-dashboard"); // redirect after login
  };

  return (
    <Box
      sx={{
        height: "100vh",
       backgroundImage: "url('./Page Designs/NDRF_RESCUE.jpeg')", // add an image in /public (rescue team photo)
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        pt: 6,
      }}
    >
      {/* NDRF Logo */}
      <Box sx={{ textAlign: "center", mb: 2 }}>
        <img
          src="./Page Designs/NDRF_LOGO.png"
          alt="NDRF Logo"
          style={{ width: "80px", marginBottom: "10px" }}
        />
        <Typography variant="h5" fontWeight="bold">
          National Disaster Response Force
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Official Response Management System
        </Typography>
      </Box>

      {/* Login Card */}
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: "rgba(255,255,255,0.95)",
          }}
        >
          <TextField
            fullWidth
            label="Username / ID / Badge Number"
            margin="normal"
            variant="outlined"
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            variant="outlined"
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <FormControlLabel
              control={<Checkbox defaultChecked />}
              label="Remember me"
            />
            <Link href="#" underline="hover" variant="body2">
              Forgot Password
            </Link>
          </Box>

          <Button
            variant="contained"
            fullWidth
            sx={{
              py: 1.3,
              fontWeight: "bold",
              backgroundColor: "#0d47a1",
              "&:hover": { backgroundColor: "#08306b" },
            }}
            onClick={handleLogin}
          >
            LOGIN
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
