import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppRoutes from "@/routes/AppRoutes";
import { useAuthStore } from "@/features/auth/model/authStore";

export default function App() {
  const isReady = useAuthStore((s) => s.isReady);

  if (!isReady) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-white antialiased relative">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(255,191,0,0.06),transparent_55%)]" />
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="w-full flex justify-center px-6">
          <div className="w-full max-w-7xl flex items-center justify-center ">
            <AppRoutes />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
