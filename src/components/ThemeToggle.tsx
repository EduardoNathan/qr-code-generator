import { useState } from "react";
import { Box, IconButton } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: "#2B2B33",
        borderRadius: "50px",
        p: "4px",
        gap: "2px",
      }}
    >
      <IconButton
        onClick={() => setIsDark(false)}
        size="small"
        sx={{
          borderRadius: "50%",
          width: 36,
          height: 36,
          bgcolor: !isDark ? "#6d4ee0" : "transparent",
          color: !isDark ? "#fff" : "#666",
          transition: "all 0.2s",
          "&:hover": { bgcolor: !isDark ? "#6d4ee0" : "#2c2c2c" },
        }}
      >
        <LightModeIcon fontSize="small" />
      </IconButton>

      <IconButton
        onClick={() => setIsDark(true)}
        size="small"
        sx={{
          borderRadius: "50%",
          width: 36,
          height: 36,
          bgcolor: isDark ? "#6d4ee0" : "transparent",
          color: isDark ? "#fff" : "#666",
          transition: "all 0.2s",
          "&:hover": { bgcolor: isDark ? "#6d4ee0" : "#2c2c2c" },
        }}
      >
        <DarkModeIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
