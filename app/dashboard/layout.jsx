// app/dashboard/layout.jsx
import SessionWrapper from "../components/SessionWrapper";

export default function DashboardLayout({ children }) {
  return (
    <SessionWrapper>
      
      <main className="min-h-screen bg-gray-50 p-8">{children}</main>
    </SessionWrapper>
  );
}
