import { redirect } from "next/navigation";
import { getUserProfile } from "@/app/actions/user.actions";
import { Sidebar } from "@/app/components/common/sidebar";
import { Navbar } from "@/app/components/common/navbar";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const response = await getUserProfile();

  if (!response?.success && !response?.data) {
    redirect("/auth/sign-in");
  }

  return (
    <div className="bg-white flex flex-row relative">
      <Sidebar />
      <div className="pt-[30px] px-5 md:px-10 pb-10 w-full md:ml-[250px]">
        <Navbar user={response?.data} />
        <div className="mt-[30px] max-w-[1440px]">{children}</div>
      </div>
    </div>
  );
}
