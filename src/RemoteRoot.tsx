import { Outlet, useNavigate, useRoutes } from "react-router";

function RemoteHome() {
    const navigate = useNavigate();

    return (
        <div>
            <button onClick={() => navigate("one", { relative: 'route' })}>Link to one</button>
            <button onClick={() => navigate("two", { relative: 'route' })}>Link to two</button>
            <Outlet />
        </div>
    );
}

export function Component() {
    const routes = useRoutes([{
        path: '',
        element: <RemoteHome />,
        children: [
            { path: 'one', element: <div>one</div> },
            { path: 'two', element: <div>two</div> }
        ],
    }]);

    return routes;
}
