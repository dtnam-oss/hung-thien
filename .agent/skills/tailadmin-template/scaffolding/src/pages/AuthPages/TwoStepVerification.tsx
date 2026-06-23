import OtpForm from "../../components/auth/OtpForm";
import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";

export default function TwoStepVerification() {
  return (
    <>
      <PageMeta
        title="React.js Two Step Verification Dashboard | Quản Lý Vận Tải - React.js Admin Dashboard Template"
        description="This is React.js Two Step Verification Tables Dashboard page for Quản Lý Vận Tải - React.js Tailwind CSS Admin Dashboard Template"
      />
      <AuthLayout>
        <OtpForm />
      </AuthLayout>
    </>
  );
}
