import PageMeta from "../../components/common/PageMeta";
import EmailContent from "../../components/email/EmailInbox/EmailContent";
import EmailSidebar from "../../components/email/EmailSidebar/EmailSidebar";

export default function EmailInbox() {
  return (
    <>
      <PageMeta
        title="React.js Inbox Dashboard | Quản Lý Vận Tải - React.js Admin Dashboard Template"
        description="This is React.js Inbox Dashboard page for Quản Lý Vận Tải - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="sm:h-[calc(100vh-174px)] h-screen xl:h-[calc(100vh-186px)">
        <div className="flex flex-col gap-5 xl:grid xl:grid-cols-12 sm:gap-5">
          <div className="xl:col-span-3 col-span-full">
            <EmailSidebar />
          </div>
          <EmailContent />
        </div>
      </div>
    </>
  );
}
