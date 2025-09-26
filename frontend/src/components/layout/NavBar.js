import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "../ThemeToggle";

export default function NavBar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate?.() || (() => {});

  useEffect(() => {
    fetch("/api/auth/me").then(async (r) => {
      if (r.ok) {
        setUser(await r.json());
      } else {
        setUser(null);
      }
    }).catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    navigate("/");
  }

  return (
    <AppBar position="sticky" sx={{ background: "linear-gradient(90deg,#0ea5e9,#10b981)" }}>
      <Toolbar>
        <Box component={Link} to="/" sx={{ textDecoration: "none", color: "inherit", mr: 2 }}>
          <Typography variant="h6">🌿 Leaf Lounge</Typography>
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        {!user ? (
          <>
            <Button color="inherit" component={Link} to="/login">Login</Button>
            <Button color="inherit" component={Link} to="/register">Register</Button>
          </>
        ) : (
          <>
            {user.is_staff && (<Button color="inherit" component={Link} to="/admin">Admin</Button>)}
            <Button color="inherit" component={Link} to="/profile">{user.username}</Button>
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          </>
        )}
        <Button color="inherit" component={Link} to="/cart">Cart</Button>
        <ThemeToggle />
      </Toolbar>
    </AppBar>
  );
}


