import React, { Component } from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Box from "@mui/material/Box";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default class RoomJoinPage extends Component {
  constructor(props) {
    super(props);
    this.state = { roomCode: "", error: "", showSnack: false };
    this.handleTextFieldChange = this.handleTextFieldChange.bind(this);
    this.roomButtonPressed = this.roomButtonPressed.bind(this);
  }

  handleTextFieldChange(e) {
    this.setState({ roomCode: e.target.value, error: "" });
  }

  async roomButtonPressed() {
    // TODO: Wire to backend join endpoint when available
    if (!this.state.roomCode.trim()) {
      this.setState({ error: "Please enter a room code", showSnack: true });
      return;
    }
    try {
      const response = await fetch(`/api/get-room?code=${encodeURIComponent(this.state.roomCode)}`);
      if (!response.ok) {
        this.setState({ error: "Invalid room code. Try again.", showSnack: true });
        return;
      }
      // If valid, navigate to room
      window.location.href = `/room/${this.state.roomCode}`;
    } catch (_e) {
      this.setState({ error: "Network error. Try again.", showSnack: true });
    }
  }

  render() {
    return (
      <Box sx={{ 
        position: "relative",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <Box sx={{ position: "absolute", top: 16, right: 16, zIndex: 2 }}>
          <ThemeToggle />
        </Box>
        
        <Box sx={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          borderRadius: 4,
          p: 4,
          mx: 2,
          maxWidth: 400,
          width: "100%",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.2)"
        }}>
        <Grid
          container
          spacing={3}
          direction="column"
          alignItems="center"
          justifyContent="center"
        >
        <Grid item sx={{ width: "100%" }}>
          <Typography 
            variant="h3" 
            component="h1" 
            sx={{ 
              textAlign: "center", 
              mb: 2,
              color: "white",
              fontWeight: "bold",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
            }}
          >
            🚪 Join a Room
          </Typography>
        </Grid>

        <Grid item sx={{ width: "100%", maxWidth: 360, mx: "auto" }}>
          <FormControl fullWidth>
            <TextField
              label="Code"
              placeholder="Enter a Room Code"
              value={this.state.roomCode}
              onChange={this.handleTextFieldChange}
              error={Boolean(this.state.error)}
            />
            <FormHelperText sx={{ textAlign: "center" }}>
              {this.state.error || ""}
            </FormHelperText>
          </FormControl>
        </Grid>

        <Grid item sx={{ width: "100%", maxWidth: 360, mx: "auto" }}>
          <Button variant="contained" color="primary" fullWidth sx={{ mb: 1.5 }} onClick={this.roomButtonPressed}>
            Enter Room
          </Button>
          <Button variant="contained" color="secondary" fullWidth component={Link} to="/">
            Back
          </Button>
        </Grid>
        </Grid>
        <Snackbar
          open={this.state.showSnack}
          autoHideDuration={3000}
          onClose={() => this.setState({ showSnack: false })}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="error" onClose={() => this.setState({ showSnack: false })} sx={{ width: "100%" }}>
            {this.state.error || "Invalid room code. Try again."}
          </Alert>
        </Snackbar>
      </Box>
      </Box>
    );
  }
}