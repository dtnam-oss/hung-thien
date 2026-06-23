# CRUD Patterns Reference

> Common patterns for List, Detail, Create, Edit pages.

---

## Overview

Most admin pages follow CRUD patterns:
- **C**reate - Form to add new items
- **R**ead - List view + Detail view
- **U**pdate - Edit form
- **D**elete - Delete confirmation

---

## List Page Pattern

### Structure

```tsx
export default function ItemListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const deleteModal = useModal();
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <PageMeta title="Items - TailAdmin" />
      
      <PageBreadCrumb
        pageTitle="Items"
        items={[
          { label: "Dashboard", path: "/" },
          { label: "Items" },
        ]}
      />
      
      {/* Header with actions */}
      <div className="mt-6 flex items-center justify-between">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 ..."
          />
        </div>
        <Link to="/items/create">
          <Button startIcon={<PlusIcon />}>Add New</Button>
        </Link>
      </div>
      
      {/* Table */}
      <div className="mt-6 rounded-2xl border ...">
        <table className="min-w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td><Badge color={item.active ? "success" : "error"}>{item.status}</Badge></td>
                <td>{formatDate(item.createdAt)}</td>
                <td>
                  <TableDropdown
                    actions={[
                      { label: "View", onClick: () => navigate(`/items/${item.id}`) },
                      { label: "Edit", onClick: () => navigate(`/items/${item.id}/edit`) },
                      { label: "Delete", onClick: () => { setSelectedItem(item); deleteModal.openModal(); }, danger: true },
                    ]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Pagination */}
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
      
      {/* Delete confirmation modal */}
      <Modal isOpen={deleteModal.isOpen} onClose={deleteModal.closeModal}>
        <div className="p-6">
          <h3>Delete Item</h3>
          <p>Are you sure you want to delete "{selectedItem?.name}"?</p>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" onClick={deleteModal.closeModal}>Cancel</Button>
            <Button onClick={() => handleDelete(selectedItem.id)}>Delete</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
```

---

## Detail Page Pattern

### Structure

```tsx
export default function ItemDetailPage() {
  const { id } = useParams();
  const goBack = useGoBack();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetchItem(id).then(setItem);
  }, [id]);

  if (!item) return <Spinner />;

  return (
    <>
      <PageMeta title={`${item.name} - TailAdmin`} />
      
      <PageBreadCrumb
        pageTitle={item.name}
        items={[
          { label: "Dashboard", path: "/" },
          { label: "Items", path: "/items" },
          { label: item.name },
        ]}
      />
      
      {/* Actions */}
      <div className="mt-6 flex items-center justify-between">
        <button onClick={goBack} className="flex items-center gap-2 text-gray-500">
          <ArrowLeftIcon /> Back
        </button>
        <div className="flex gap-3">
          <Link to={`/items/${id}/edit`}>
            <Button variant="outline">Edit</Button>
          </Link>
          <Button>Download</Button>
        </div>
      </div>
      
      {/* Detail content */}
      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8">
          <div className="rounded-2xl border bg-white p-6 ...">
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="mt-4 text-gray-600">{item.description}</p>
            {/* More details */}
          </div>
        </div>
        
        <div className="col-span-12 xl:col-span-4">
          <div className="rounded-2xl border bg-white p-6 ...">
            <h4 className="font-medium">Status</h4>
            <Badge color={item.active ? "success" : "error"} className="mt-2">
              {item.status}
            </Badge>
            
            <h4 className="mt-6 font-medium">Created</h4>
            <p className="mt-2 text-gray-600">{formatDate(item.createdAt)}</p>
          </div>
        </div>
      </div>
    </>
  );
}
```

---

## Create/Edit Form Pattern

### Structure

```tsx
export default function ItemFormPage() {
  const { id } = useParams(); // undefined for create
  const navigate = useNavigate();
  const goBack = useGoBack();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
    category: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Load existing data for edit
  useEffect(() => {
    if (isEdit) {
      fetchItem(id).then((item) => setFormData(item));
    }
  }, [id]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.category) newErrors.category = "Category is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    try {
      if (isEdit) {
        await updateItem(id, formData);
      } else {
        await createItem(formData);
      }
      navigate("/items");
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageMeta title={`${isEdit ? "Edit" : "Create"} Item - TailAdmin`} />
      
      <PageBreadCrumb
        pageTitle={isEdit ? "Edit Item" : "Create Item"}
        items={[
          { label: "Dashboard", path: "/" },
          { label: "Items", path: "/items" },
          { label: isEdit ? "Edit" : "Create" },
        ]}
      />
      
      <form onSubmit={handleSubmit} className="mt-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Main form */}
          <div className="col-span-12 xl:col-span-8">
            <div className="rounded-2xl border bg-white p-6 ...">
              <h3 className="mb-6 text-lg font-semibold">Item Information</h3>
              
              <div className="space-y-6">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    error={!!errors.name}
                    hint={errors.name}
                  />
                </div>
                
                <div>
                  <Label htmlFor="description">Description</Label>
                  <TextArea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    options={categoryOptions}
                    defaultValue={formData.category}
                    onChange={(value) => setFormData({ ...formData, category: value })}
                  />
                  {errors.category && <p className="mt-1 text-sm text-error-500">{errors.category}</p>}
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="col-span-12 xl:col-span-4">
            <div className="rounded-2xl border bg-white p-6 ...">
              <h3 className="mb-6 text-lg font-semibold">Status</h3>
              <Switch
                id="status"
                checked={formData.status === "active"}
                onChange={(checked) => setFormData({ ...formData, status: checked ? "active" : "inactive" })}
                label="Active"
              />
            </div>
            
            {/* Actions sticky */}
            <div className="sticky top-20 mt-6 rounded-2xl border bg-white p-6 ...">
              <div className="flex flex-col gap-3">
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : isEdit ? "Update" : "Create"}
                </Button>
                <Button type="button" variant="outline" onClick={goBack}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {errors.submit && (
          <Alert variant="error" title="Error" message={errors.submit} className="mt-6" />
        )}
      </form>
    </>
  );
}
```

---

## Delete Pattern

### Confirmation Modal

```tsx
const deleteModal = useModal();
const [itemToDelete, setItemToDelete] = useState(null);

const handleDeleteClick = (item) => {
  setItemToDelete(item);
  deleteModal.openModal();
};

const handleConfirmDelete = async () => {
  try {
    await deleteItem(itemToDelete.id);
    setItems(items.filter((i) => i.id !== itemToDelete.id));
    deleteModal.closeModal();
  } catch (error) {
    console.error(error);
  }
};

<Modal isOpen={deleteModal.isOpen} onClose={deleteModal.closeModal}>
  <div className="p-6 text-center">
    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-error-50">
      <TrashIcon className="h-6 w-6 text-error-500" />
    </div>
    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
      Delete Item
    </h3>
    <p className="mt-2 text-gray-500 dark:text-gray-400">
      Are you sure you want to delete "{itemToDelete?.name}"? This action cannot be undone.
    </p>
    <div className="mt-6 flex justify-center gap-3">
      <Button variant="outline" onClick={deleteModal.closeModal}>
        Cancel
      </Button>
      <Button onClick={handleConfirmDelete}>
        Delete
      </Button>
    </div>
  </div>
</Modal>
```

---

## Filtering Pattern

```tsx
const [filters, setFilters] = useState({
  status: "",
  category: "",
  dateRange: { start: null, end: null },
});

const filteredItems = items.filter((item) => {
  if (filters.status && item.status !== filters.status) return false;
  if (filters.category && item.category !== filters.category) return false;
  if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
  return true;
});

<div className="flex items-center gap-4">
  <Select
    options={[
      { value: "", label: "All Status" },
      { value: "active", label: "Active" },
      { value: "inactive", label: "Inactive" },
    ]}
    onChange={(value) => setFilters({ ...filters, status: value })}
  />
  
  <Select
    options={[
      { value: "", label: "All Categories" },
      ...categories.map((c) => ({ value: c.id, label: c.name })),
    ]}
    onChange={(value) => setFilters({ ...filters, category: value })}
  />
  
  <Button variant="outline" onClick={() => setFilters({ status: "", category: "" })}>
    Clear Filters
  </Button>
</div>
```
