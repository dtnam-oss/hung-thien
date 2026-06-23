import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import ListExample from "../../components/list";

export default function Lists() {
  return (
    <>
      <PageMeta
        title="React.js List Dashboard | Quản Lý Vận Tải - React.js Admin Dashboard Template"
        description="This is React.js List page for Quản Lý Vận Tải - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Lists" />
      <ListExample />
    </>
  );
}
