import Link from "next/link";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const navItems = [
    { label: "Dashboard", href: "/" },
    { label: "Inventory", href: "/inventory" },
    { label: "Sales (POS)", href: "/pos" },
    { label: "Prescriptions", href: "/prescriptions" },
    { label: "Customers", href: "/customers" },
    { label: "Reports", href: "/reports" },
  ];

  return (
    <aside className={`${styles.sidebar} glass-panel`}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>+</div>
        <h2 className={styles.logoText}>PharmaPlus</h2>
      </div>

      <nav className={styles.nav}>
        <ul>
          {navItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>A</div>
          <div>
            <p className={styles.userName}>Admin User</p>
            <p className={styles.userRole}>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
