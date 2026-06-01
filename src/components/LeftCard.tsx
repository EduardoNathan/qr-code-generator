import { Button, Stack, TextField, Typography } from "@mui/material";
import QrCode2Icon from "@mui/icons-material/QrCode2";

interface LeftCardProps {
  conteudo: string;
  setConteudo: (v: string) => void;
  onGerar: () => void;
}
export function LeftCard({ conteudo, setConteudo, onGerar }: LeftCardProps) {
  return (
    <Stack
      direction="column"
      sx={{ width: "500px", gap: 3, alignItems: "flex-start" }}
    >
      <Stack sx={{ alignItems: "center", width: "100%", gap: 0.5 }}>
        <Typography sx={{ fontWeight: "800", fontSize: "22px" }}>
          Gere seu QR Code
        </Typography>
        <Typography
          sx={{ fontWeight: "400", fontSize: "14px", color: "text.secondary" }}
        >
          Digite um texto, link ou qualquer informação.
        </Typography>
      </Stack>

      <Stack sx={{ width: "100%", gap: 1 }}>
        <Typography sx={{ fontWeight: "700", fontSize: "14px" }}>
          Conteúdo
        </Typography>
        <TextField
          value={conteudo}
          onChange={(e) => setConteudo(e.target.value)}
          placeholder="https://..."
          multiline
          rows={4}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "18px",
            },
          }}
          slotProps={{ htmlInput: { maxLength: 1000 } }}
          fullWidth
        />
      </Stack>

      <Button
        fullWidth
        startIcon={<QrCode2Icon />}
        onClick={onGerar}
        sx={{
          bgcolor: "#6d4ee0",
          color: "#fff",
          fontWeight: "700",
          fontSize: "16px",
          py: 1.5,
          borderRadius: "12px",
          "&:hover": { bgcolor: "#5a3dcc" },
        }}
      >
        Gerar QR Code
      </Button>
    </Stack>
  );
}
