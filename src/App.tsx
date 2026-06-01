import { Stack } from "@mui/material";
import "./App.css";
import { Header } from "./components/Header";
import { LeftCard } from "./components/LeftCard";
import { RightCard } from "./components/RightCard";
import { useState } from "react";

function App() {
  const [conteudo, setConteudo] = useState("");
  const [qrValue, setQrValue] = useState("");

  function handleGerar() {
    setQrValue(conteudo);
  }

  function handleReset() {
    setQrValue("");
    setConteudo("");
  }

  return (
    <Stack direction={"column"}>
      <Header />
      <Stack direction="row" sx={{ justifyContent: "center", p: 4 }}>
        <Stack direction="row">
          <Stack
            sx={{ bgcolor: "#1A1A22", p: 4, borderRadius: "16px 0 0 16px" }}
          >
            <LeftCard
              conteudo={conteudo}
              setConteudo={setConteudo}
              onGerar={handleGerar}
            />
          </Stack>
          <Stack
            sx={{ bgcolor: "#2B2B33", p: 4, borderRadius: "0 16px 16px 0" }}
          >
            <RightCard qrValue={qrValue} onReset={handleReset} />
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

export default App;
