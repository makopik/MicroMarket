import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  IconButton,
} from "@micro-market/shared-ui/src";

interface Photo {
  id: string;
  title: string;
  author: string;
  url: string;
  likes: number;
}

// Временные данные, имитирующие ответ от будущего бэкенда
const MOCK_PHOTOS: Photo[] = [
  {
    id: "1",
    title: "Свежесть гор",
    author: "alex_travel",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    likes: 142,
  },
  {
    id: "2",
    title: "Огни неонового Токио",
    author: "neon_rider",
    url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    likes: 328,
  },
  {
    id: "3",
    title: "Минимализм пустыни",
    author: "sand_ghost",
    url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
    likes: 95,
  },
  {
    id: "4",
    title: "Утренний туман в лесу",
    author: "nature_lover",
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
    likes: 511,
  },
];

export const PhotoGrid: React.FC = () => {
  const handleLike = (id: string) => {
    console.log(`Тут в будущем будет axios.post(/api/v1/photos/${id}/like)`);
  };

  return (
    <Grid container spacing={3}>
      {MOCK_PHOTOS.map((photo) => (
        <Grid item xs={12} sm={6} md={4} key={photo.id}>
          <Card
            sx={{
              transition: "transform 0.2s ease-in-out",
              "&:hover": { transform: "scale(1.02)", cursor: "pointer" },
            }}
          >
            <CardMedia
              component="img"
              height="260"
              image={photo.url}
              alt={photo.title}
              sx={{ objectFit: "cover" }}
            />
            <CardContent
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 600, color: "#222" }}
                >
                  {photo.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "#666" }}>
                  by @{photo.author}
                </Typography>
              </Box>
              <IconButton
                onClick={() => handleLike(photo.id)}
                sx={{
                  border: "1px solid #eee",
                  borderRadius: "20px",
                  px: 2,
                  py: 0.5,
                  fontSize: "14px",
                  "&:hover": {
                    backgroundColor: "#fff0f1",
                    borderColor: "#ff4757",
                  },
                }}
              >
                ❤️ {photo.likes}
              </IconButton>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default PhotoGrid;
