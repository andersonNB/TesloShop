export const revalidate = 60;
import {getPaginatedProductsWithImages} from "@/actions";
import {ErrorComponent, Pagination, ProductGrid, Title} from "@/components";
import Link from "next/link";

interface Props {
	searchParams: {
		page?: string;
	};
}

{
	/**
	 * TAREAS
	 * 1. arreglar el bug al momento de loguearse en despligue queda en ciclo
	 * 2. cuando se crea un proudcto esta arrojando un error de 404, pero el endpoint de crear retorna 200
	 * 3. el carrito en producción esta arrojando un error
	 */
}

export default async function Home({searchParams}: Props) {
	const pageSearch = await searchParams;
	const {products, totalPages, ok} = await getPaginatedProductsWithImages({
		page: Number(pageSearch.page),
	});

	if (!ok) {
		// Podrías retornar un componente de error personalizado aquí
		return <ErrorComponent />;
	}

	if (products.length === 0) {
		return (
			<div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
				<Title
					title="Tienda"
					subtitle="Aun no hay productos publicados"
					className="mb-0"
				/>
				<Link
					href="/auth/login"
					className="rounded-md bg-blue-600 px-4 py-2 text-white"
				>
					Ir al login
				</Link>
			</div>
		);
	}

	return (
		<>
			<Title title="Tienda" subtitle="Todos los productos" className="mb-2" />
			<ProductGrid products={products} />
			<Pagination totalPages={totalPages} />
		</>
	);
}
