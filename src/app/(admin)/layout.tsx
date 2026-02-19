export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex">
            {/* <Sidebar /> */}
            <main>{children}</main>
        </div>
    );
}
