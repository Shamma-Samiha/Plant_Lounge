import React, { Component } from "react";
import { Grid, Button, ButtonGroup, Typography, Box } from "@mui/material";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import ProductsPage from "./ProductsPage";
import ProductDetailPage from "./ProductDetailPage";
import CartPage from "./cart/CartPage";
import { LoginPage, RegisterPage, ProfilePage } from "./AuthPages";
import NavBar from "./layout/NavBar";
import Footer from "./layout/Footer";
import AdminDashboard from "./AdminDashboard";
import ContactPage from "./ContactPage";

export default class HomePage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      roomCode: null,
    };

    this.clearRoomCode = this.clearRoomCode.bind(this);
  }

  async componentDidMount() {
    fetch("/api/user-in-room")
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          roomCode: data.code,
        });
      });
  }

  clearRoomCode() {
    this.setState({ roomCode: null });
  }

  // Simple auth gate: check presence of an auth token in localStorage
  isAuthenticated() {
    try {
      return Boolean(localStorage.getItem("authToken"));
    } catch (_e) {
      return false;
    }
  }

  requireAuth(element) {
    return this.isAuthenticated() ? element : <Navigate to="/login" replace />;
  }

  renderHomePage() {
    return (
      <Box sx={{ 
        position: "relative", 
        minHeight: "100vh",
        background: {
          xs: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
          md: "url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat"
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
          p: 6,
          mx: 2,
          maxWidth: 600,
          width: "100%",
          boxShadow: "0 16px 48px rgba(2, 6, 23, 0.4)",
          border: "1px solid rgba(255, 255, 255, 0.15)"
        }}>
          <Grid container spacing={4} direction="column" alignItems="center">
            <Grid item xs={12}>
              <Typography 
                variant="h2" 
                component="h1" 
                align="center"
                sx={{
                  fontWeight: "bold",
                  color: "white",
                  textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                  mb: 2
                }}
              >
                🎵 Music Controller
              </Typography>
              <Typography 
                variant="h5" 
                align="center" 
                sx={{
                  color: "rgba(255, 255, 255, 0.9)",
                  fontWeight: 300
                }}
              >
                Music Controller Application
              </Typography>
            </Grid>
            
            <Grid item xs={12} sx={{ width: "100%" }}>
              <ButtonGroup 
                fullWidth
                disableElevation 
                variant="contained" 
                color="primary" 
                size="large"
                sx={{ mb: 3 }}
              >
                <Button 
                  to="/join" 
                  component={Link}
                  sx={{ 
                    py: 2, 
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    "&:hover": { transform: "translateY(-2px)" }
                  }}
                >
                  🚪 Join a Room
                </Button>
                <Button 
                  to="/create" 
                  component={Link}
                  color="secondary"
                  sx={{ 
                    py: 2, 
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    "&:hover": { transform: "translateY(-2px)" }
                  }}
                >
                  ✨ Create a Room
                </Button>
              </ButtonGroup>
            </Grid>
            
            <Grid item xs={12} sx={{ width: "100%" }}>
              <ButtonGroup 
                fullWidth
                variant="outlined" 
                size="large"
                sx={{
                  "& .MuiButton-root": {
                    borderColor: "rgba(255, 255, 255, 0.5)",
                    color: "white",
                    "&:hover": {
                      borderColor: "white",
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      transform: "translateY(-2px)"
                    }
                  }
                }}
              >
                <Button to="/login" component={Link}>
                  🔐 Login
                </Button>
                <Button to="/register" component={Link}>
                  📝 Register
                </Button>
              </ButtonGroup>
            </Grid>
          </Grid>
        </Box>
      </Box>
    );
  }

  render() {
    return (
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Legacy music-controller routes removed */}
        </Routes>
        <Footer />
      </Router>
    );
  }
}