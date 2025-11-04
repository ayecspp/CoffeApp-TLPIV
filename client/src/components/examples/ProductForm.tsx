import ProductForm from "../ProductForm";
import { ThemeProvider } from "../ThemeProvider";

export default function ProductFormExample() {
  return (
    <ThemeProvider>
      <div className="p-8">
        <ProductForm
          onSubmit={(data) => console.log("Submit:", data)}
          onCancel={() => console.log("Cancel")}
        />
      </div>
    </ThemeProvider>
  );
}
