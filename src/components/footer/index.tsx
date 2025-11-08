import React from "react";


const Footer: React.FC = () => {
    return <footer className="flex justify-center items-center h-20 p-2 border-t border-neutral-800">
        <p className="text-neutral-400">© 2025 {process.env.NEXT_PUBLIC_PROFILE_NAME}. All rights reserved.</p>
    </footer>;
};

export default Footer;
