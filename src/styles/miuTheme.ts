"use client";

import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: { primary: { main: "#2e0352" } },
  typography: {
    fontFamily: "Jost",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
          @font-face {
            font-family: "Jost";
            font-weight: normal;
            font-style: normal;
            src: url("../assets/fonts/Jost/Jost-Regular.ttf");
        }

        @font-face {
            font-family: "Cormorant";
            font-weight: normal;
            font-style: normal;
            src: url("../assets/fonts/Cormorant/CormorantGaramond-Regular.ttf");
        }
      `,
    },
  },
});

export default theme;
