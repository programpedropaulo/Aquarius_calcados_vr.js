// NO-OP shim para "react-router-dom" no Next App Router.
// Mantém o app rodando enquanto você migra.
// Tudo aqui não faz nada, só evita "module not found".

export const BrowserRouter = ({ children }) => children ?? null;
export const Routes        = ({ children }) => children ?? null;
export const Route         = () => null;
export const Link          = ({ children }) => children ?? null;
export const NavLink       = ({ children }) => children ?? null;

// Navegação: função vazia
export const useNavigate = () => () => {};

// Params/Location vazios
export const useParams   = () => ({});
export const useLocation = () => ({ pathname: "/", search: "", hash: "" });

// ÚNICO default export
export default {};
