import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useDropzone } from "react-dropzone";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

// Dummy rescue center coordinates
const rescueCenters = [
  { id: 1, name: "Hyderabad", coords: [17.385044, 78.486671] },
  { id: 2, name: "Delhi", coords: [28.7041, 77.1025] },
  { id: 3, name: "Mumbai", coords: [19.076, 72.8777] },
];

// Dummy resource deployment data
const resourceData = [
  { name: "Food", value: 400 },
  { name: "Medical", value: 300 },
  { name: "Rescue Teams", value: 200 },
  { name: "Shelter", value: 100 },
];

export default function NDRF_dashboard() {
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const onDrop = (acceptedFiles) => {
    setUploadedFiles(acceptedFiles);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <Box sx={{ padding: 3, backgroundColor: "#0a1929", minHeight: "100vh", color: "#fff" }}>
      <Typography variant="h4" gutterBottom sx={{ color: "#90caf9" }}>
        🚨 NDRF Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Image Upload Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ backgroundColor: "#1e2a38", color: "#fff" }}>
            <CardContent>
              <Typography variant="h6">📤 Upload Drone Images</Typography>
              <Box
                {...getRootProps()}
                sx={{
                  border: "2px dashed #90caf9",
                  padding: "20px",
                  textAlign: "center",
                  marginTop: "10px",
                  cursor: "pointer",
                }}
              >
                <input {...getInputProps()} />
                {isDragActive ? (
                  <p>Drop the files here...</p>
                ) : (
                  <p>Drag & drop files here, or click to upload</p>
                )}
                <Button
                  variant="contained"
                  startIcon={<CloudUploadIcon />}
                  sx={{ marginTop: 2 }}
                >
                  Upload
                </Button>
              </Box>
              {uploadedFiles.length > 0 && (
                <Box sx={{ marginTop: 2 }}>
                  <Typography variant="body2">Uploaded Files:</Typography>
                  {uploadedFiles.map((file) => (
                    <Typography key={file.path}>{file.path}</Typography>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Map Section */}
        <Grid item xs={12} md={8}>
          <Card sx={{ backgroundColor: "#1e2a38", color: "#fff", height: "400px" }}>
            <CardContent>
              <Typography variant="h6">📍 Rescue Center Locations</Typography>
              <MapContainer
                center={[20.5937, 78.9629]} // Center on India
                zoom={5}
                style={{ height: "300px", marginTop: "10px", borderRadius: "10px" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap contributors"
                />
                {rescueCenters.map((center) => (
                  <Marker key={center.id} position={center.coords}>
                    <Popup>{center.name}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Resource Deployment Chart */}
        <Grid item xs={12} md={6}>
          <Card sx={{ backgroundColor: "#1e2a38", color: "#fff", height: "300px" }}>
            <CardContent>
              <Typography variant="h6">📦 Resource Deployment</Typography>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={resourceData}>
                  <XAxis dataKey="name" stroke="#90caf9" />
                  <YAxis stroke="#90caf9" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#90caf9" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Weather Alerts Placeholder */}
        <Grid item xs={12} md={6}>
          <Card sx={{ backgroundColor: "#1e2a38", color: "#fff", height: "300px" }}>
            <CardContent>
              <Typography variant="h6">🌦️ Weather Alerts</Typography>
              <Typography variant="body2" sx={{ marginTop: 2 }}>
                Real-time weather alerts will be integrated here...
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
