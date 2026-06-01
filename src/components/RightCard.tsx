import { Button, Stack, Typography } from "@mui/material";
import { Box } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import CodeIcon from "@mui/icons-material/Code";
import RefreshIcon from "@mui/icons-material/Refresh";
import { QRCodeSVG } from "qrcode.react";

interface RightCardProps {
  qrValue: string;
  onReset: () => void;
}

export function RightCard({ qrValue, onReset }: RightCardProps) {
  return (
    <Stack
      direction="column"
      sx={{ width: "500px", gap: 3, alignItems: "center" }}
    >
      <Stack sx={{ alignItems: "center", width: "100%", gap: 0.5 }}>
        <Typography sx={{ fontWeight: "800", fontSize: "22px" }}>
          Seu QR Code
        </Typography>
        <Typography
          sx={{ fontWeight: "400", fontSize: "14px", color: "text.secondary" }}
        >
          Escaneie para visualizar o conteúdo
        </Typography>
      </Stack>

      <Box
        sx={{
          bgcolor: "#fff",
          borderRadius: 4,
          p: 3,
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
          width: 280,
          height: 280,
        }}
      >
        {qrValue ? (
          <QRCodeSVG value={qrValue} size={232} />
        ) : (
          <Typography sx={{ color: "#aaa", fontSize: 14 }}>
            Seu QR aparece aqui
          </Typography>
        )}
      </Box>

      <Stack direction="row" sx={{ width: "100%", gap: 1 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<DownloadIcon />}
          sx={{
            color: "#FFF",
            borderColor: "#FFF",
            fontWeight: "700",
            fontSize: "16px",
            py: 1.5,
            borderRadius: "12px",
          }}
        >
          Download PNG
        </Button>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<CodeIcon />}
          sx={{
            color: "#6D4EE0",
            borderColor: "#6D4EE0",
            fontWeight: "700",
            fontSize: "16px",
            py: 1.5,
            borderRadius: "12px",
          }}
        >
          Download SVG
        </Button>
      </Stack>

      <Button
        onClick={onReset}
        startIcon={<RefreshIcon />}
        sx={{
          fontWeight: "700",
          fontSize: "12px",
          py: 1.5,
          borderRadius: "12px",
          color: "#6D4EE0",
        }}
      >
        Gerar novamente
      </Button>
    </Stack>
  );
}
