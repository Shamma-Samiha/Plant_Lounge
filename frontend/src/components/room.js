import React, { Component } from "react";
import { Grid, Button, Typography, Box } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import ThemeToggle from "./ThemeToggle";

// Wrapper component to handle React Router v6
const RoomWrapper = ({ leaveRoomCallback }) => {
  return <RoomWithRouter leaveRoomCallback={leaveRoomCallback} />;
};

// Main room component
class RoomWithRouter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      votesToSkip: 2,
      guestCanPause: false,
      isHost: false,
      showSettings: false,
    };
    this.leaveButtonPressed = this.leaveButtonPressed.bind(this);
    this.updateShowSettings = this.updateShowSettings.bind(this);
    this.renderSettingsButton = this.renderSettingsButton.bind(this);
    this.renderSettings = this.renderSettings.bind(this);
  }

  componentDidMount() {
    // Get room code from URL - for now use a mock or get from props
    this.roomCode = window.location.pathname.split('/room/')[1];
    this.getRoomDetails();
  }

  getRoomDetails() {
    if (!this.roomCode) return;
    
    fetch("/api/get-room" + "?code=" + this.roomCode)
      .then((response) => {
        if (!response.ok) {
          this.props.leaveRoomCallback();
          window.location.href = "/";
        }
        return response.json();
      })
      .then((data) => {
        this.setState({
          votesToSkip: data.votes_to_skip,
          guestCanPause: data.guest_can_pause,
          isHost: data.is_host,
        });
      })
      .catch((error) => {
        console.error("Error fetching room details:", error);
        // For demo purposes, set some default values
        this.setState({
          votesToSkip: 2,
          guestCanPause: true,
          isHost: true,
        });
      });
  }

  leaveButtonPressed() {
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    };
    fetch("/api/leave-room", requestOptions)
      .then((_response) => {
        this.props.leaveRoomCallback();
        window.location.href = "/";
      })
      .catch((error) => {
        console.error("Error leaving room:", error);
        // Still redirect even if API call fails
        this.props.leaveRoomCallback();
        window.location.href = "/";
      });
  }

  updateShowSettings(value) {
    this.setState({
      showSettings: value,
    });
  }

  renderSettings() {
    return (
      <Grid container spacing={1}>
        <Grid item xs={12} align="center">
          <Typography component="h4" variant="h4">
            Settings
          </Typography>
        </Grid>
        <Grid item xs={12} align="center">
          <Typography variant="h6" component="h6">
            Guest Can Pause: {this.state.guestCanPause ? "Yes" : "No"}
          </Typography>
        </Grid>
        <Grid item xs={12} align="center">
          <Typography variant="h6" component="h6">
            Votes To Skip: {this.state.votesToSkip}
          </Typography>
        </Grid>
        <Grid item xs={12} align="center">
          <Button
            color="secondary"
            variant="contained"
            onClick={() => this.updateShowSettings(false)}
          >
            Close
          </Button>
        </Grid>
      </Grid>
    );
  }

  renderSettingsButton() {
    return (
      <Grid item xs={12} align="center">
        <Button
          color="primary"
          variant="contained"
          onClick={() => this.updateShowSettings(true)}
        >
          Settings
        </Button>
      </Grid>
    );
  }

  render() {
    if (this.state.showSettings) {
      return (
        <Box sx={{ position: "relative" }}>
          <Box sx={{ position: "absolute", top: 16, right: 16, zIndex: 1 }}>
            <ThemeToggle />
          </Box>
          {this.renderSettings()}
        </Box>
      );
    }
    
    return (
      <Box sx={{ 
        position: "relative",
        minHeight: "100vh",
        background: {
          xs: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
          md: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat"
        },
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <Box sx={{ position: "absolute", top: 16, right: 16, zIndex: 2 }}>
          <ThemeToggle />
        </Box>
        
        <Box sx={{
          background: "rgba(16, 24, 40, 0.5)",
          backdropFilter: "blur(12px)",
          borderRadius: 3,
          p: 4,
          mx: 2,
          maxWidth: 500,
          width: "100%",
          boxShadow: "0 16px 48px rgba(2, 6, 23, 0.4)",
          border: "1px solid rgba(255, 255, 255, 0.15)"
        }}>
        <Grid container spacing={3} direction="column" alignItems="center">
        <Grid item xs={12}>
          <Typography 
            variant="h3" 
            component="h1"
            sx={{
              color: "white",
              fontWeight: "bold",
              textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
              textAlign: "center",
              mb: 3
            }}
          >
            🎵 Room: {this.roomCode || "Loading..."}
          </Typography>
        </Grid>
        
        <Grid item xs={12} sx={{ width: "100%" }}>
          <Box sx={{
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: 2,
            p: 3,
            mb: 2
          }}>
            <Typography variant="h6" sx={{ color: "white", mb: 1 }}>
              🎮 Guest Control: {this.state.guestCanPause ? "✅ Yes" : "❌ No"}
            </Typography>
            <Typography variant="h6" sx={{ color: "white" }}>
              🗳️ Votes To Skip: {this.state.votesToSkip}
            </Typography>
          </Box>
        </Grid>
          {this.state.isHost ? this.renderSettingsButton() : null}
        
        <Grid item xs={12} sx={{ width: "100%" }}>
          <Button
            color="secondary"
            variant="contained"
            onClick={this.leaveButtonPressed}
            startIcon={<ArrowBack />}
            fullWidth
            size="large"
            sx={{
              py: 2,
              fontSize: "1.1rem",
              fontWeight: "bold",
              "&:hover": { transform: "translateY(-2px)" }
            }}
          >
            🚪 Leave Room
          </Button>
        </Grid>
        </Grid>
        </Box>
      </Box>
    );
  }
}

export default RoomWrapper;