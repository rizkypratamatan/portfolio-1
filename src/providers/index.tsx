import TanstackProvider from "@/providers/TanstackProvider";
import React from "react";


const Providers = ({children}: { children: React.ReactNode }) => {
    return (
        <TanstackProvider>{children}</TanstackProvider>
    );
};

export default Providers;
