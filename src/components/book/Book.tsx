"use client";

import DesktopBook from "./DesktopBook";
import MobileBook from "./MobileBook";


export default function Book() {
    return (
        <>
        <div className="block min-[750px]:hidden">
            <MobileBook />
        </div>

        <div className="hidden min-[750px]:block">
            <DesktopBook />
        </div>
        </>
    );
}