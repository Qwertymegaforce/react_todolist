import App from "./App";
import { createRoot } from "react-dom/client";


const root = document.getElementById('root') as HTMLDivElement
const reactRoot = createRoot(root)
reactRoot.render(<App/>)