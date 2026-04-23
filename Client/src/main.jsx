import { createRoot } from 'react-dom/client'

import { BrowserRouter } from "react-router";
import GlobalRoutes from './Routers/GlobalRoutes';


createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    
<GlobalRoutes />

  </BrowserRouter>
)
