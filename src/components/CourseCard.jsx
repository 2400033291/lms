import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography variant="h6">{course.title}</Typography>
        <Typography variant="body2">{course.shortDesc}</Typography>
        <div style={{ marginTop: 12 }}>
          <Link to={`/courses/${course.id}`}><Button variant="contained">Open</Button></Link>
        </div>
      </CardContent>
    </Card>
  );
}
