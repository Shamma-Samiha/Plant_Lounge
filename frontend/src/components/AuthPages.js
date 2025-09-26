import React, { useState } from "react";
import { Box, Paper, TextField, Button, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    const res = await fetch('/api/auth/login',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username,password})});
    if(res.ok){ navigate('/'); } else { alert('Invalid credentials'); }
  }

  return (
    <Box sx={{ display:'flex', justifyContent:'center', p:4 }}>
      <Paper sx={{ p:3, width: 360 }}>
        <Typography variant="h6" sx={{ mb:2 }}>Login</Typography>
        <Stack component="form" spacing={2} onSubmit={submit}>
          <TextField label="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
          <TextField label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <Button type="submit" variant="contained">Login</Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    const res = await fetch('/api/auth/register',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({username,email,password})});
    if(res.ok){ navigate('/login'); } else { alert('Registration failed'); }
  }

  return (
    <Box sx={{ display:'flex', justifyContent:'center', p:4 }}>
      <Paper sx={{ p:3, width: 360 }}>
        <Typography variant="h6" sx={{ mb:2 }}>Register</Typography>
        <Stack component="form" spacing={2} onSubmit={submit}>
          <TextField label="Username" value={username} onChange={(e)=>setUsername(e.target.value)} />
          <TextField label="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <TextField label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <Button type="submit" variant="contained">Create account</Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export function ProfilePage(){
  const [profile, setProfile] = useState({ email:'', first_name:'', last_name:'' });
  const [loaded, setLoaded] = useState(false);

  React.useEffect(()=>{
    fetch('/api/auth/me').then(async (r)=>{
      if(!r.ok){ window.location.href='/login'; return; }
      const data = await r.json();
      setProfile({ email:data.email||'', first_name:data.first_name||'', last_name:data.last_name||'' });
      setLoaded(true);
    });
  },[]);

  async function save(){
    const res = await fetch('/api/auth/me',{ method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify(profile)});
    if(res.ok){ alert('Saved'); }
  }

  if(!loaded) return null;

  return (
    <Box sx={{ display:'flex', justifyContent:'center', p:4 }}>
      <Paper sx={{ p:3, width: 480 }}>
        <Typography variant="h6" sx={{ mb:2 }}>Your Profile</Typography>
        <Stack spacing={2}>
          <TextField label="Email" value={profile.email} onChange={(e)=>setProfile({...profile, email:e.target.value})} />
          <TextField label="First name" value={profile.first_name} onChange={(e)=>setProfile({...profile, first_name:e.target.value})} />
          <TextField label="Last name" value={profile.last_name} onChange={(e)=>setProfile({...profile, last_name:e.target.value})} />
          <Button variant="contained" onClick={save}>Save</Button>
        </Stack>
      </Paper>
    </Box>
  );
}


