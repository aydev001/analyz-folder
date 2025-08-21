import { useQuery } from '@tanstack/react-query';
import productsRequests from 'src/lib/requests/catalog-products/catalog-products.requests';
import { CatalogProductTable } from '../catalog-product-table';
import { Box } from '@mui/material';

export function CatalogProducts({
  folderId,
  type,
}: {
  folderId: string;
  type: 'catalog' | 'subCatalog';
}) {
  const { data, isLoading } = useQuery({
    queryKey: ['catalog_product', folderId],
    queryFn:
      type === 'catalog'
        ? () => productsRequests.getCatalogProducts(folderId)
        : () => productsRequests.getSubCatalogProducts(folderId),
  });

  const products = data?.results || [];

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100px',
          opacity: '0.5',
        }}
      >
        <p>Loading products...</p>
      </Box>
    );
  }

  return (
    <div>
      <CatalogProductTable products={products} type={type} />
    </div>
  );
}
