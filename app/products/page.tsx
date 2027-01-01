import ProductsPage from "./components/ProductsPage";

// The category comes from the URL on the server, so the product grid is in the page's HTML.
export default async function ProductsPageWrapper({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  return <ProductsPage initialCategory={typeof category === "string" ? category : undefined} />;
}
