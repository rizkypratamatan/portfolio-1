import React from "react";


const Footer: React.FC = () => {
    return <footer className="flex justify-center items-center h-16 p-2 border-t border-neutral-800 md:h-20">
        <p className="text-xs text-neutral-400 md:text-base">© 2025 {process.env.NEXT_PUBLIC_PROFILE_NAME}. All rights
            reserved.</p>
    </footer>;
};

export default Footer;
