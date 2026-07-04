import { notFound } from "next/navigation";
import { getShopBySlug } from "@/lib/data";
import StoreClient from "./StoreClient";

export default async function StorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shop = getShopBySlug(slug);

  if (!shop) {
    notFound();
  }

  return <StoreClient shop={shop} />;
}
