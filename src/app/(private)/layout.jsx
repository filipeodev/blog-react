import Aside from "@/components/layout/Aside";

export default function PrivateLayout({ children }) {
    return (
        <div className="container">
            <Aside />
            <div className="contentPage">
                {children}
            </div>
        </div>
    )
}