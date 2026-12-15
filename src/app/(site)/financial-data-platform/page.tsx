import { productBySlug } from "@/content/products";
import { ProductPage } from "@/components/site/ProductPage";
export const metadata = { title: "Financial Data Platform" };
export default function Page() { return <ProductPage p={productBySlug("financial-data-platform")!} />; }
