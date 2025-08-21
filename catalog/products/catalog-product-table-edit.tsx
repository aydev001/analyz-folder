import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { z as zod } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { Form, Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import productsRequests from 'src/lib/requests/catalog-products/catalog-products.requests';
import catalogRequests from 'src/lib/requests/catalog/catalog.requests';
import type { ICatalogFolder } from 'src/lib/requests/catalog/catalog.models';
import type {
  IUnity,
  ICatalogProducts,
  IUpdateCatalogProduct,
} from 'src/lib/requests/catalog-products/catalog-products.models';
import type { PageAble } from 'src/types/common';
import { useParams } from 'react-router';

const PRODUCT_TYPES = [
  { value: 'PRODUCT', label: 'Mahsulot' },
  { value: 'MECHANISM', label: 'Mexanizm' },
  { value: 'HUMAN_RESOURCE', label: 'Inson resursi' },
  { value: 'SERVICE', label: 'Xizmat' },
] as const;

const schema = zod.object({
  productType: zod.enum(['MECHANISM', 'PRODUCT', 'HUMAN_RESOURCE', 'SERVICE']),
  productName: zod.string().min(1, 'Nomini kiriting'),
  catalog: zod.string().min(1, 'Katalogni tanlang'),
  unit: zod.string().optional(),
});

type SchemaType = zod.infer<typeof schema>;

type Props = {
  open: boolean;
  onClose: () => void;
  product: ICatalogProducts;
};

export function CatalogProductUpdateDrawer({ open, onClose, product }: Props) {
  const queryClient = useQueryClient();
  const { catalogId } = useParams();

  const methods = useForm<SchemaType>({
    mode: 'all',
    resolver: zodResolver(schema),
    defaultValues: {
      productType: product.type,
      productName: product.name,
      catalog: catalogId,
      unit: product.unity?.id ?? '',
    },
  });

  const { handleSubmit } = methods;

  const { data: unityData } = useQuery<PageAble<IUnity>>({
    queryKey: ['unities'],
    queryFn: productsRequests.getAllUnity,
  });
  const unities = unityData?.results || [];

  const { data: catalogData } = useQuery<{ data: ICatalogFolder[] }>({
    queryKey: ['catalog_folder'],
    queryFn: catalogRequests.getCatalogFolders,
  });

  const { mutate: updateProduct, isPending } = useMutation({
    mutationFn: async (formData: SchemaType) => {
      const payload: IUpdateCatalogProduct = {
        name: formData.productName,
        type: formData.productType,
        unity_id: formData.productType === 'PRODUCT' ? formData.unit : undefined,
        folder_id: formData.catalog,
      };

      await productsRequests.updateProduct(product.id, payload);
    },
    onSuccess: () => {
      toast.success('Resurs yangilandi');
      queryClient.invalidateQueries({ queryKey: ['catalog_product'] });
      onClose();
    },
    onError: () => toast.error('Xatolik yuz berdi'),
  });

  const onSubmit = handleSubmit((formData) => updateProduct(formData));

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      title="Resursni tahrirlash"
      maxWidth="sm"
      content={
        <Form methods={methods} onSubmit={onSubmit}>
          <Field.Select name="productType" label="Resurs turi" fullWidth>
            {PRODUCT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </Field.Select>

          <Field.Text
            name="productName"
            label="Nomi"
            placeholder="Nomini kiriting"
            fullWidth
            sx={{ mt: 2 }}
          />

          <Field.Select name="catalog" label="Katalog" fullWidth sx={{ mt: 2 }}>
            <option value="" disabled>
              Tanlash
            </option>
            {catalogData?.data.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.product_count})
              </option>
            ))}
          </Field.Select>

          <Field.Select name="unit" label="Birligi" fullWidth sx={{ mt: 2 }}>
            <option value="" disabled>
              Tanlash
            </option>
            {unities.map((u) => (
              <option key={u.id} value={u.id}>
                {u.value}
              </option>
            ))}
          </Field.Select>
        </Form>
      }
      action={
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isPending}
          onClick={onSubmit}
          startIcon={<Iconify icon="solar:pen-bold" />}
        >
          {isPending ? 'Saqlanmoqda...' : 'Saqlash'}
        </Button>
      }
    />
  );
}
