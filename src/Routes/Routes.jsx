import { createBrowserRouter } from "react-router";
import RootLayouts from "../Layouts/RootLayouts/RootLayouts";
export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayouts />
    }
])