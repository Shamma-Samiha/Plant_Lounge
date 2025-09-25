// src/components/CreateRoomPage.js — MUI v5 + React Router v6/7
// Key updates:
// - Switch imports to @mui/material (v5) instead of @material-ui/* (v4). [web:21]
// - Use controlled inputs: value + onChange for RadioGroup and TextField. [web:31][web:92]
// - Replace non-API Grid alignment props with sx/System props. [web:21][web:13]
// - Use <Navigate> for programmatic navigation in a class component (v6/7). [web:51]

import React, { Component } from "react";

// MUI v5 per-component imports. [web:21]
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Box from "@mui/material/Box";

import { Link, Navigate } from "react-router-dom"; // v6/7 navigation via <Navigate/>. [web:51]
import ThemeToggle from "./ThemeToggle";

export default class CreateRoomPage extends Component {
  // Default values for initial render.
  static defaultProps = {
    votesToSkip: 2,
    guestCanPause: true,
  };

  constructor(props) {
    super(props);
    this.state = {
      // Keep a boolean in state; RadioGroup passes strings so cast on change. [web:31]
      guestCanPause: this.props.guestCanPause,
      // Keep numeric state for API payloads and validation. [web:92]
      votesToSkip: this.props.votesToSkip,
      // For Router v6 navigation after successful create. [web:51]
      redirectTo: null,
    };

    this.handleRoomButtonPressed = this.handleRoomButtonPressed.bind(this);
    this.handleVotesChange = this.handleVotesChange.bind(this);
    this.handleGuestCanPauseChange = this.handleGuestCanPauseChange.bind(this);
  }

  handleVotesChange(e) {
    // Enforce numeric value and min=1 to avoid sending a string. [web:92]
    this.setState({ votesToSkip: Math.max(1, Number(e.target.value)) });
  }

  handleGuestCanPauseChange(e) {
    // RadioGroup emits string values; convert to boolean for state. [web:31]
    this.setState({ guestCanPause: e.target.value === "true" });
  }

  async handleRoomButtonPressed() {
    // Submit using JSON body with the controlled state values. [web:92]
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        votes_to_skip: this.state.votesToSkip,
        guest_can_pause: this.state.guestCanPause,
      }),
    };

    try {
      const response = await fetch("/api/create-room", requestOptions);
      if (!response.ok) throw new Error("Create failed");
      const data = await response.json();
      // Class-friendly navigation in Router v6/7 via rendering <Navigate/>. [web:51]
      this.setState({ redirectTo: `/room/${data.code}` });
    } catch (err) {
      // In real apps, surface an error Alert or helper text here. [web:92]
      // eslint-disable-next-line no-console
      console.error(err);
    }
  }

  render() {
    // Perform programmatic redirect after successful creation. [web:51]
    if (this.state.redirectTo) {
      return <Navigate to={this.state.redirectTo} replace />;
    }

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
          maxWidth: 500,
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
            component="h1" 
            variant="h3" 
            sx={{ 
              textAlign: "center", 
              mb: 2,
              color: "white",
              fontWeight: "bold",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
            }}
          >
            ✨ Create A Room
          </Typography>
        </Grid>

        <Grid item sx={{ width: "100%", maxWidth: 360, mx: "auto" }}>
          <FormControl component="fieldset" fullWidth>
            <FormLabel id="guest-control-label" sx={{ textAlign: "center", mb: 1 }}>
              Guest Control of Playback State
            </FormLabel>
            <RadioGroup
              row
              aria-labelledby="guest-control-label"
              name="guest-control"
              value={String(this.state.guestCanPause)}
              onChange={this.handleGuestCanPauseChange}
              sx={{ justifyContent: "space-around" }}
            >
              <FormControlLabel value="true" control={<Radio color="primary" />} label="Play/Pause" />
              <FormControlLabel value="false" control={<Radio color="secondary" />} label="No Control" />
            </RadioGroup>
          </FormControl>
        </Grid>

        <Grid item sx={{ width: "100%", maxWidth: 360, mx: "auto" }}>
          <FormControl fullWidth>
            <TextField
              required
              type="number"
              value={this.state.votesToSkip}
              onChange={this.handleVotesChange}
              inputProps={{ min: 1, style: { textAlign: "center" } }}
              sx={{ mb: 0.5 }}
            />
            <FormHelperText sx={{ textAlign: "center" }}>
              Votes Required To Skip Song
            </FormHelperText>
          </FormControl>
        </Grid>

        <Grid item sx={{ width: "100%", maxWidth: 360, mx: "auto" }}>
          <Button
            color="primary"
            variant="contained"
            fullWidth
            size="medium"
            onClick={this.handleRoomButtonPressed}
            sx={{ mb: 1.5 }}
          >
            Create A Room
          </Button>
          <Button
            color="secondary"
            variant="contained"
            fullWidth
            size="medium"
            to="/"
            component={Link}
          >
            Back
          </Button>
        </Grid>
        </Grid>
      </Box>
      </Box>
    );
  }
}
