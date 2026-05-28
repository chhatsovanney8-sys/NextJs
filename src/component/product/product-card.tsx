import { productType } from "../../lib/product";
import Link from "next/link";
export default function ProductCardComponent({
  images,
  id,
  title,
  description,
  slug,
}: productType) {
  return (
    <Link href={`/product/${slug}`}>
      <div className="bg-amber-100 m-5 p-5">
        <img src={images} alt={title} />
        <h2 className="text-lg">{id}</h2>
        <h2 className="text-2xl">{title}</h2>
        <p className="text-lg line-clamp-3">{description}</p>
      </div>
    </Link>
  );
}
