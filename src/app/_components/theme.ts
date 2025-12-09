import {
  Averia_Serif_Libre,
  Platypi,
  Libertinus_Sans,
  Montserrat,
  Inter,
  Faustina,
  Sour_Gummy,
  Lora,
  Autour_One,
  Poiret_One,
  Funnel_Display,
  Cal_Sans,
  Jura,
  Comic_Relief,
} from "next/font/google";
import { createTheme } from "@mui/material/styles";
import type {} from "@mui/x-date-pickers/themeAugmentation";

const Averia = Averia_Serif_Libre({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});
const pagination = Sour_Gummy({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const textField = Faustina({
  weight: ["300", "400", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});
const textLabel = Jura({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const platypi = Platypi({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});
const button = Comic_Relief({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});
const liber = Libertinus_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});
const montH5 = Montserrat({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});
const inter = Inter({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});
const body1 = Libertinus_Sans({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});
const listItems = Autour_One({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#000000",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#000000ff",
      contrastText: "",
    },
    background: {
      default: "#000000",
      paper: "#ffffff",
    },
    text: {
      primary: "#ffffff",
      secondary: "#0b0a0aff",
    },

    divider: "#e0e0e0",
  },
  typography: {
    fontFamily: `Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif`,

    h1: { fontFamily: "'Roboto Slab', serif" },
    h2: { fontFamily: "'Roboto Slab', serif" },
    h3: { fontFamily: "'Roboto Slab', serif" },
    h4: { fontFamily: `${Averia.style.fontFamily}` },
    h5: {
      fontFamily: `${montH5.style.fontFamily}`,
      fontWeight: 300,
      letterSpacing: 0.2,
    },
    h6: {
      fontFamily: `${platypi.style.fontFamily}`,
      fontWeight: 300,
      letterSpacing: 0.6,
      fontSize: "25px",
    },

    body1: {
      fontFamily: `${body1.style.fontFamily}`,
      fontWeight: 300,
      letterSpacing: 0.2,
    },
    body2: {
      fontFamily: `${montH5.style.fontFamily}`,
      fontWeight: 300,
      letterSpacing: 0.2,
    },
    button: {
      fontFamily: `${button.style.fontFamily}`,
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: `${body1.style.fontFamily}`,
          color: "#0b0a0aff",
          fontWeight: 300,
          fontSize: "18px",
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          fontFamily: `${body1.style.fontFamily}`,
          color: "#0b0a0aff",
          fontSize: "17px",
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 3 },
      styleOverrides: {
        root: ({ ownerState }) => ({
          border: ownerState?.square ? "none" : "1px solid #e6e6e6",
        }),
      },
    },
    MuiButton: {
      defaultProps: { variant: "contained", color: "primary" },
      styleOverrides: {
        contained: {
          boxShadow: "none",
          color: "#ffffff !important",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid #f0f0f0",
          color: "#1d1a1aff",
        },
        head: {
          fontWeight: 600,
          backgroundColor: "#fafafa",
          borderBottom: "1px solid #e6e6e6 !important",
        },
      },
    },
    // MuiTableRow: {
    //   styleOverrides: {
    //     root: {
    //       "&:hover": {
    //         backgroundColor: "#fafafa",
    //       },
    //     },
    //   },
    // },

    MuiInputBase: {
      styleOverrides: {
        input: {
          color: "#1d1a1aff",
          fontFamily: `${textField.style.fontFamily}`,
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          fontFamily: `${textField.style.fontFamily}`,
          fontWeight: 800,
          color: "#1d1a1aff",
        },
      },
      defaultProps: { size: "small", variant: "outlined" },
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          fontFamily: `${pagination.style.fontFamily}`,
          fontWeight: 800,
          color: "#1d1a1aff",
        },
      },
    },
    MuiTablePaginationActions: {
      styleOverrides: {
        root: {
          fontFamily: `${pagination.style.fontFamily}`,
          fontWeight: 800,
          color: "#1d1a1aff",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: "12px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.15)",
          padding: "4px 0",
        },
        list: {
          paddingTop: 0,
          paddingBottom: 0,
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.9rem",
          color: "#1d1a1aff",
          padding: "10px 16px",
          "&.Mui-selected": {
            backgroundColor: "#e5e7eb !important",
          },
          // "&:hover": {
          //   backgroundColor: "#f3f4f6",
          // },
        },
      },
    },

    MuiPaginationItem: {
      styleOverrides: {
        root: {
          fontFamily: `${pagination.style.fontFamily}`,
          fontWeight: 800,
          color: "#1d1a1aff",
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: `${textLabel.style.fontFamily}`,
          fontSize: "0.95rem",
        },
      },
    },

        MuiOutlinedInput: {
      styleOverrides: {
        // base style for the fieldset
        notchedOutline: {
          borderColor: "#3b3737ff",
          borderWidth: 1,
        },
        root: {
          fontFamily: `${textLabel.style.fontFamily}`,
          fontSize: "0.95rem",

          // ensure the fieldset always has our base color
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3b3737ff",
          },

          // when the input root is hovered (normal textfield)
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#424141ff",
          },

          // when the input is focused
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#454444ff",
            borderWidth: 1.5,
          },

          // disabled
          "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0,0,0,0.06)",
          },
        },
      },
    },

    // this covers the case where a parent wrapper (FormControl / DatePicker) receives the hover
    MuiFormControl: {
      styleOverrides: {
        root: {
          // when the wrapper is hovered, force the outline color on any nested outlined input
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#424141ff",
          },
          // if wrapper gets focused-like class
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#454444ff",
            borderWidth: 1.5,
          },
        },
      },
    },

    MuiCssBaseline: {
      styleOverrides: {
        ".MuiOutlinedInput-notchedOutline": {
          borderColor: "#3b3737ff !important",
        },
        ".MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "#424141ff !important",
        },
        ".MuiFormControl-root:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "#424141ff !important",
        },
        ".MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "#454444ff !important",
          borderWidth: "1.5px !important",
        },
      },
    },
    MuiPickersOutlinedInput: {
      styleOverrides: {
       root:{
        // "&hover"
        // ensure the fieldset always has our base color
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3b3737ff",
          },

          // when the input root is hovered (normal textfield)
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#424141ff",
          },

          // when the input is focused
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#454444ff",
            borderWidth: 1.5,
          },

          // disabled
          "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0,0,0,0.06)",
          },
       }
      },
    },

    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontFamily: `${listItems.style.fontFamily}`,
        },
      },
    },

    // Calendar header month/year text and controls
    MuiPickersCalendarHeader: {
      styleOverrides: {
        label: {
          fontFamily: `${textLabel.style.fontFamily}`,
          fontSize: "1rem",
          color: "#1d1a1aff",
          fontWeight: 600,
        },
        switchViewButton: {
          color: "#1d1a1aff",
          // if you want the svg inside to match as well
          "& svg": { color: "#1d1a1aff" },
        },
      },
    },

    // Year selection view

    // Day cells
    MuiPickersDay: {
      styleOverrides: {
        root: {
          color: "#0f172a", // default day text color
          fontWeight: 500,
        },
        today: {
          border: `1px solid #2563eb`,
        },
      },
    },
  },
});

export default theme;
