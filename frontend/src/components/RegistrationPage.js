import React, { Component } from "react";
import {
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default class RegistrationPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      error: "",
      loading: false,
    };
    this.handleTextFieldChange = this.handleTextFieldChange.bind(this);
    this.handleRegister = this.handleRegister.bind(this);
  }

  handleTextFieldChange(e) {
    this.setState({
      [e.target.name]: e.target.value,
      error: "",
    });
  }

  async handleRegister(e) {
    e.preventDefault();
    this.setState({ loading: true, error: "" });

    // Validation
    if (!this.state.username || !this.state.email || !this.state.password || !this.state.confirmPassword) {
      this.setState({ 
        error: "Please fill in all fields",
        loading: false 
      });
      return;
    }

    if (this.state.password !== this.state.confirmPassword) {
      this.setState({ 
        error: "Passwords do not match",
        loading: false 
      });
      return;
    }

    if (this.state.password.length < 6) {
      this.setState({ 
        error: "Password must be at least 6 characters long",
        loading: false 
      });
      return;
    }

    try {
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: this.state.username,
          email: this.state.email,
          password: this.state.password,
        }),
      };

      const response = await fetch("/api/register", requestOptions);
      const data = await response.json();

      if (response.ok) {
        // Store auth token if provided
        if (data.token) {
          localStorage.setItem("authToken", data.token);
        }
        // Redirect to home page
        this.props.history.push("/");
      } else {
        this.setState({ 
          error: data.error || "Registration failed",
          loading: false 
        });
      }
    } catch (error) {
      this.setState({ 
        error: "Network error. Please try again.",
        loading: false 
      });
    }
  }

  render() {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            p: 4,
            maxWidth: 400,
            width: "100%",
            position: "relative",
            borderRadius: 3,
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)"
          }}
        >
          <Box sx={{ position: "absolute", top: 16, right: 16 }}>
            <ThemeToggle />
          </Box>

          <Grid container spacing={3} direction="column">
            <Grid item>
              <Typography
                variant="h3"
                component="h1"
                align="center"
                gutterBottom
                sx={{
                  fontWeight: "bold",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  mb: 1
                }}
              >
                📝 Sign Up
              </Typography>
              <Typography
                variant="h6"
                align="center"
                color="text.secondary"
                sx={{ fontWeight: 300 }}
              >
                Join House Party today
              </Typography>
            </Grid>

            {this.state.error && (
              <Grid item>
                <Alert severity="error">{this.state.error}</Alert>
              </Grid>
            )}

            <Grid item>
              <form onSubmit={this.handleRegister}>
                <Grid container spacing={2} direction="column">
                  <Grid item>
                    <TextField
                      fullWidth
                      label="Username"
                      name="username"
                      value={this.state.username}
                      onChange={this.handleTextFieldChange}
                      required
                      autoComplete="username"
                    />
                  </Grid>
                  <Grid item>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={this.state.email}
                      onChange={this.handleTextFieldChange}
                      required
                      autoComplete="email"
                    />
                  </Grid>
                  <Grid item>
                    <TextField
                      fullWidth
                      label="Password"
                      name="password"
                      type="password"
                      value={this.state.password}
                      onChange={this.handleTextFieldChange}
                      required
                      autoComplete="new-password"
                      helperText="Password must be at least 6 characters"
                    />
                  </Grid>
                  <Grid item>
                    <TextField
                      fullWidth
                      label="Confirm Password"
                      name="confirmPassword"
                      type="password"
                      value={this.state.confirmPassword}
                      onChange={this.handleTextFieldChange}
                      required
                      autoComplete="new-password"
                    />
                  </Grid>
                  <Grid item>
                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      color="primary"
                      size="large"
                      disabled={this.state.loading}
                      sx={{ mt: 2 }}
                    >
                      {this.state.loading ? (
                        <CircularProgress size={24} />
                      ) : (
                        "Sign Up"
                      )}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Grid>

            <Grid item>
              <Typography variant="body2" align="center">
                Already have an account?{" "}
                <Link
                  to="/login"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Button variant="text" color="primary">
                    Login here
                  </Button>
                </Link>
              </Typography>
            </Grid>

            <Grid item>
              <Box sx={{ textAlign: "center" }}>
                <Link
                  to="/"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Button variant="outlined" color="secondary">
                    Back to Home
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    );
  }
}
