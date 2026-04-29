import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import styles from "./DashboardLayout.module.css";

export default function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.layout}>
      <DashboardSidebar />
      <main className={styles.main}>
        <div className={styles.container}>
          {children}
        </div>
      </main>
    </div>
  );
}
