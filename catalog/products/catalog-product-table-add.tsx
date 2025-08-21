import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  Button,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useBoolean } from 'minimal-shared/hooks';
import { useFieldArray, useForm, useFormContext } from 'react-hook-form';
import { z as zod } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { Field, Form } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import productsRequests from 'src/lib/requests/catalog-products/catalog-products.requests';
import type { IUnity } from 'src/lib/requests/catalog-products/catalog-products.models';
import catalogRequests from 'src/lib/requests/catalog/catalog.requests';
import type { ICatalogFolder } from 'src/lib/requests/catalog/catalog.models';
import type { PageAble } from 'src/types/common';


const PRODUCT_TYPES = [
  { value: 'PRODUCT', label: 'Mahsulot' },
  { value: 'MECHANISM', label: 'Mexanizm' },
  { value: 'HUMAN_RESOURCE', label: 'Inson resursi' },
  { value: 'SERVICE', label: 'Xizmat' },
] as const;

type ProductType = (typeof PRODUCT_TYPES)[number]['value'];


const productSchema = zod.object({
  productType: zod.enum(['MECHANISM', 'PRODUCT', 'HUMAN_RESOURCE', 'SERVICE']),
  productName: zod.string().min(1, 'Nomini kiriting'),
  catalog: zod.string().min(1, 'Katalogni tanlang'),
  unit: zod.string().optional(), 
});

const formSchema = zod.object({
  products: zod.array(productSchema).min(1, "Kamida bitta resurs qo'shing"),
});

type ProductSchemaType = zod.infer<typeof formSchema>;

const defaultResource = {
  productType: 'PRODUCT' as ProductType,
  productName: '',
  catalog: '',
  unit: '',
};


export function CatalogProductAdd() {
  const addDialog = useBoolean();
  const queryClient = useQueryClient();

  const methods = useForm<ProductSchemaType>({
    mode: 'all',
    resolver: zodResolver(formSchema),
    defaultValues: { products: [defaultResource] },
  });

  const { handleSubmit, reset } = methods;

  const { data: unityData } = useQuery<PageAble<IUnity>>({
    queryKey: ['unities'],
    queryFn: productsRequests.getAllUnity,
  });
  const unities = unityData?.results || [];

  const { data: catalogData } = useQuery<{ data: ICatalogFolder[] }>({
    queryKey: ['catalog_folder'],
    queryFn: catalogRequests.getCatalogFolders,
  });

  const { mutate: createResources, isPending } = useMutation({
    mutationFn: async (formData: ProductSchemaType) => {
      for (const res of formData.products) {
        await productsRequests.createProduct({
          name: res.productName,
          type: res.productType,
          unity_id: res.unit,
          product_code: `PRD-${Date.now()}`,
          folder_id: res.catalog,
        });
      }
    },
    onSuccess: () => {
      toast.success("Resurs(lar) qo'shildi");
      queryClient.invalidateQueries({ queryKey: ['catalog_product'] });
      onClose();
    },
    onError: () => toast.error('Xatolik yuz berdi'),
  });

  const onSubmit = handleSubmit((formData) => createResources(formData));

  const onClose = () => {
    reset();
    addDialog.onFalse();
  };

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        onClick={addDialog.onTrue}
        startIcon={<Iconify icon="mingcute:add-line" />}
      >
        Mahsulot qo&apos;shish
      </Button>

      <ConfirmDialog
        open={addDialog.value}
        onClose={onClose}
        title="Mahsulot qo'shish"
        maxWidth="lg"
        content={
          <Form methods={methods} onSubmit={onSubmit}>
            <TableForm catalogs={catalogData?.data || []} unities={unities} />
          </Form>
        }
        action={
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            onClick={onSubmit}
          >
            {isPending ? 'Saqlanmoqda...' : 'Saqlash'}
          </Button>
        }
      />
    </>
  );
}


type TableFormProps = {
  catalogs: ICatalogFolder[];
  unities: IUnity[];
};

function TableForm({ catalogs, unities }: TableFormProps) {
  const { control, formState } = useFormContext<ProductSchemaType>();
  const productArray = useFieldArray({ control, name: 'products' });

  return (
    <Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell width={180}>Resurs turi</TableCell>
              <TableCell width={230}>Nomi</TableCell>
              <TableCell width={180}>Katalog</TableCell>
              <TableCell width={150}>Birligi</TableCell>
              <TableCell width={60}>Amal</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {productArray.fields.map((field, index) => (
                <TableRow key={field.id}>
                  <TableCell sx={{ py: 0, px: 0.5 }}>
                    <Field.Select
                      slotProps={{
                        formHelperText: {
                          sx: {
                            display: 'none',
                          },
                        },
                        select: {
                          displayEmpty: true,
                        },
                      }}
                      size="small"
                      name={`products.${index}.productType`}
                    >
                      {PRODUCT_TYPES.map((t) => (
                        <MenuItem key={t.value} value={t.value}>
                          {t.label}
                        </MenuItem>
                      ))}
                    </Field.Select>
                  </TableCell>

                  <TableCell sx={{ py: 0, px: 0.5 }}>
                    <Field.Text
                      slotProps={{
                        formHelperText: {
                          sx: {
                            display: 'none',
                          },
                        },
                        select: {
                          displayEmpty: true,
                        },
                      }}
                      size="small"
                      name={`products.${index}.productName`}
                      placeholder="Nomini kiriting"
                    />
                  </TableCell>

                  <TableCell sx={{ py: 0, px: 0.5 }}>
                    <Field.Select
                      slotProps={{
                        formHelperText: {
                          sx: {
                            display: 'none',
                          },
                        },
                        select: {
                          displayEmpty: true,
                        },
                      }}
                      size="small"
                      name={`products.${index}.catalog`}
                      placeholder="Katalog tanlang"
                    >
                      <MenuItem value="" disabled>
                        Tanlash
                      </MenuItem>
                      {catalogs.map((c) => (
                        <MenuItem key={c.id} value={c.id}>
                          {c.name} ({c.product_count})
                        </MenuItem>
                      ))}
                    </Field.Select>
                  </TableCell>

                  <TableCell sx={{ py: 0, px: 0.5 }}>
                    <Field.Select
                      slotProps={{
                        formHelperText: {
                          sx: {
                            display: 'none',
                          },
                        },
                        select: {
                          displayEmpty: true,
                        },
                      }}
                      size="small"
                      name={`products.${index}.unit`}
                      placeholder="Birligini tanlang"
                    >
                      <MenuItem value="" disabled>
                        Tanlash
                      </MenuItem>
                      {unities.map((u) => (
                        <MenuItem key={u.id} value={u.id}>
                          {u.value}
                        </MenuItem>
                      ))}
                    </Field.Select>
                  </TableCell>

                  <TableCell>
                    <IconButton
                      onClick={() => productArray.remove(index)}
                      disabled={productArray.fields.length === 1}
                      color="error"
                      size="small"
                    >
                      <Iconify icon="solar:trash-bin-trash-bold" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Divider sx={{ my: 1 }} />

      <Stack direction="row" spacing={1}>
        <Button
          variant="text"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => productArray.append(defaultResource)}
          color="primary"
        >
          Yana qo&apos;shish
        </Button>
      </Stack>

      {formState.errors.products && (
        <Typography color="error" variant="body2" sx={{ mt: 1 }}>
          {formState.errors.products.message}
        </Typography>
      )}
    </Box>
  );
}
