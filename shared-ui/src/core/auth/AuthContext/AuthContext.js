"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuth = exports.AuthProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const apiClient_1 = __importDefault(require("../../api/apiClient"));
const react_router_dom_1 = require("react-router-dom");
const AuthContext = (0, react_1.createContext)(null);
const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = (0, react_1.useState)(false);
    const [isLoading, setIsLoading] = (0, react_1.useState)(true);
    const navigate = (0, react_router_dom_1.useNavigate)();
    (0, react_1.useEffect)(() => {
        const checkToken = async () => {
            try {
                await apiClient_1.default.get("/api/auth/check_token");
                setIsAuthenticated(true);
            }
            catch {
                setIsAuthenticated(false);
            }
            finally {
                setIsLoading(false);
            }
        };
        checkToken();
    }, []);
    const login = async (username, password) => {
        await apiClient_1.default.post("/api/auth", { username, password });
        setIsAuthenticated(true);
    };
    const logout = async () => {
        try {
            await apiClient_1.default.post("/api/auth/logout");
        }
        finally {
            setIsAuthenticated(false);
            navigate("/login");
        }
    };
    return ((0, jsx_runtime_1.jsx)(AuthContext.Provider, { value: { isAuthenticated, login, logout, isLoading }, children: children }));
};
exports.AuthProvider = AuthProvider;
const useAuth = () => {
    const context = (0, react_1.useContext)(AuthContext);
    if (!context) {
        throw new Error("useAuth должен использоваться внутри AuthProvider");
    }
    return context;
};
exports.useAuth = useAuth;
