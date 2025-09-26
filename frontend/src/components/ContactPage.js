import React from "react";
import { Box, Typography } from "@mui/material";

export default function ContactPage(){
  return (
    <Box sx={{ p:3 }}>
      <Typography variant="h4" sx={{ mb:2 }}>Contact & Visit Leaf Lounge</Typography>
      <Typography>Address: 123 Greenway Ave, Springfield</Typography>
      <Typography>Phone: +1 (555) 123-4567</Typography>
      <Typography>Email: hello@leaflounge.example</Typography>
      <Typography sx={{ mt:2 }}>Hours: Mon-Sat 9am-7pm, Sun 10am-5pm</Typography>
    </Box>
  );
}


