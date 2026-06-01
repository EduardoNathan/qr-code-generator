import { Button, Stack, Typography } from "@mui/material";
import { LogoMark } from "../assets/icons/logomark";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <Stack
      direction={"row"}
      sx={{
        bgcolor: "#1A1A22",
        px: 10,
        py: 2,
        borderBottom: `solid 1px #313138`,
        justifyContent: "space-between",
      }}
    >
      <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
        <LogoMark />
        <Typography
          sx={{ color: "#6d4ee0", fontSize: "24px", fontWeight: "800" }}
        >
          QR Generator
        </Typography>
      </Stack>
      <Stack direction="row" sx={{ alignItems: "center", gap: 2 }}>
        <ThemeToggle />
        <Button
          sx={{
            variant: "filled",
            bgcolor: "#6d4ee0",
            color: "#fff",
            fontWeight: "700",
          }}
        >
          Sobre
        </Button>
      </Stack>
    </Stack>
  );
}
