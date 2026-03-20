import { DashboardLayout } from "@/modules/dashboard/layout/dashboard-layout";

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <DashboardLayout>
            {children}
        </DashboardLayout>
    );
}

export default Layout;