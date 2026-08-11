"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Header;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const material_1 = require("@mui/material");
const Menu_1 = __importDefault(require("@mui/icons-material/Menu"));
const AddPhotoAlternate_1 = __importDefault(require("@mui/icons-material/AddPhotoAlternate"));
const Logout_1 = __importDefault(require("@mui/icons-material/Logout"));
const AuthContext_1 = require("../../auth/AuthContext/AuthContext");
function Header() {
    const { logout } = (0, AuthContext_1.useAuth)();
    const [anchorEl, setAnchorEl] = (0, react_1.useState)(null);
    const open = Boolean(anchorEl);
    const handleOpenMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleCloseMenu = () => {
        setAnchorEl(null);
    };
    const handleUploadClick = () => {
        handleCloseMenu();
    };
    const handleLogoutClick = () => {
        handleCloseMenu();
        logout();
    };
    return ((0, jsx_runtime_1.jsx)(material_1.AppBar, { position: "sticky", elevation: 0, sx: {
            backgroundColor: "#fff",
            color: "#000",
            borderBottom: "1px solid #e1e1e1",
            marginBottom: "32px",
        }, children: (0, jsx_runtime_1.jsx)(material_1.Toolbar, { sx: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: { xs: 2, sm: 3 },
            }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 11, display: "flex", justifyContent: "center", children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h5", sx: {
                                fontWeight: 800,
                                letterSpacing: "-0.5px",
                                textAlign: "center",
                            }, children: "\uD83D\uDCF8 PHOTO.HUB" }) }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, xs: 1, display: "flex", justifyContent: "flex-end", children: [(0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: handleOpenMenu, size: "large", edge: "start", color: "inherit", "aria-label": "menu", children: (0, jsx_runtime_1.jsx)(Menu_1.default, {}) }), (0, jsx_runtime_1.jsxs)(material_1.Menu, { anchorEl: anchorEl, open: open, onClose: handleCloseMenu, anchorOrigin: {
                                    vertical: "bottom",
                                    horizontal: "left",
                                }, transformOrigin: {
                                    vertical: "top",
                                    horizontal: "left",
                                }, children: [(0, jsx_runtime_1.jsxs)(material_1.MenuItem, { onClick: handleUploadClick, children: [(0, jsx_runtime_1.jsx)(material_1.ListItemIcon, { children: (0, jsx_runtime_1.jsx)(AddPhotoAlternate_1.default, { fontSize: "small", color: "primary" }) }), (0, jsx_runtime_1.jsx)(material_1.ListItemText, { primary: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E" })] }), (0, jsx_runtime_1.jsxs)(material_1.MenuItem, { onClick: handleLogoutClick, children: [(0, jsx_runtime_1.jsx)(material_1.ListItemIcon, { children: (0, jsx_runtime_1.jsx)(Logout_1.default, { fontSize: "small", color: "error" }) }), (0, jsx_runtime_1.jsx)(material_1.ListItemText, { primary: "\u0412\u044B\u0439\u0442\u0438", sx: { color: "error.main" } })] })] })] })] }) }) }));
}
