/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/

import { useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import Companies from "./Companies";
import Roles from "./Roles";
import Applications from "./Applications";

export default function App() {
    const [view, setView] = useState<"companies" | "roles" | "applications">("companies");

    return (
        <Box>
            <Stack direction="row" spacing={2} sx={{ p: 2 }}>
                <Button
                    variant={view === "companies" ? "contained" : "outlined"}
                    onClick={() => setView("companies")}
                >
                    Companies
                </Button>
                <Button
                    variant={view === "roles" ? "contained" : "outlined"}
                    onClick={() => setView("roles")}
                >
                    Roles
                </Button>
                <Button
                    variant={view === "applications" ? "contained" : "outlined"}
                    onClick={() => setView("applications")}>
                    Applications
                </Button>
            </Stack>

            {view === "companies" ? <Companies /> : view === "roles" ? <Roles /> : <Applications />}
        </Box>
    );
}
