import React from "react";
import { Box, Typography, Link as MLink } from "@mui/material";

export default function Footer(){
  return (
    <Box component="footer" sx={{ mt:4, py:3, textAlign:'center', background:'#f8fafc', borderTop:'1px solid #e5e7eb' }}>
      <Typography variant="subtitle1" sx={{ fontWeight:'bold' }}>Leaf Lounge</Typography>
      <Typography>123 Greenway Ave, Springfield</Typography>
      <Typography>Phone: +1 (555) 123-4567 • Email: hello@leaflounge.example</Typography>
      <Typography sx={{ mt:1 }}>
        <MLink href="/contact">Contact & Directions</MLink>
      </Typography>
    </Box>
  );
}


