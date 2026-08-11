"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.photoTheme = void 0;
const styles_1 = require("@mui/material/styles");
exports.photoTheme = (0, styles_1.createTheme)({
    palette: {
        mode: "light",
        primary: {
            main: "#111111",
        },
        background: {
            default: "#f8f9fa",
            paper: "#ffffff",
        },
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.04)",
                },
            },
        },
    },
});
