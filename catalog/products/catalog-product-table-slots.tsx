import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { UseSetStateReturn } from 'minimal-shared/hooks';
import { useBoolean, usePopover } from 'minimal-shared/hooks';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { _Z_INDEXES, PRODUCT_STOCK_OPTIONS } from 'src/_mock';
import { Field, Form } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import type { IUserTableFilters } from 'src/types/user';
import { z as zod } from 'zod';
import { CatalogProductAdd } from './catalog-product-table-add';

type ToolbarProps = {
  onResetPage: () => void;
  filters: UseSetStateReturn<IUserTableFilters>;
};

export function CatalogProductTableToolbar({ filters, onResetPage }: ToolbarProps) {
  const { state: currentFilters, setState: updateFilters } = filters;

  const handleFilterName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onResetPage();
      updateFilters({ name: event.target.value });
    },
    [onResetPage, updateFilters]
  );

  const renderFilter = () => <FilterDrawer filters={filters} onResetPage={onResetPage} />;

  const renderAddDialog = () => <CatalogProductAdd />;

  return (
    <Box
      sx={{
        p: 2.5,
        gap: 2,
        display: 'flex',
        pr: { xs: 2.5, md: 1 },
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'flex-end', md: 'center' },
        justifyContent: 'space-between',
      }}
    >
      {renderAddDialog()}

      <Box
        sx={{
          gap: 2,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <TextField
          value={currentFilters.name}
          size="small"
          onChange={handleFilterName}
          placeholder="Search"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            },
          }}
        />

        {renderFilter()}
      </Box>
    </Box>
  );
}


export const OrdersFilterSchema = zod.object({
  warehouse: zod.string(),
  project: zod.string().array(),
});
export type OrdersSchemaType = zod.infer<typeof OrdersFilterSchema>;


type FilterDrawerProps = ToolbarProps & {};

function FilterDrawer({ filters, onResetPage }: FilterDrawerProps) {
  const filterDrawer = useBoolean();

  const defaultValues: OrdersSchemaType = {
    warehouse: '',
    project: [],
  };

  const methods = useForm<OrdersSchemaType>({
    resolver: zodResolver(OrdersFilterSchema),
    defaultValues,
  });

  const filterContent = () => (
    <Box sx={{ px: 2.5, py: 3 }}>
      <Form methods={methods}>
        <Stack direction="row" spacing={2}>
          <Field.Select
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start" sx={{ mr: 0.75 }}>
                    <Iconify icon="solar:home-bold-duotone" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: 250 }}
            name="warehouse"
            label="Omborxona"
          >
            <MenuItem value="">None</MenuItem>
            <Divider sx={{ borderStyle: 'dashed' }} />
            {PRODUCT_STOCK_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.label}>
                {option.label}
              </MenuItem>
            ))}
          </Field.Select>

          <Field.MultiSelect
            slotProps={{
              select: {
                startAdornment: (
                  <InputAdornment position="start" sx={{ mr: 0.75 }}>
                    <Iconify icon="solar:buildings-bold-duotone" />
                  </InputAdornment>
                ),
              },
            }}
            chip
            checkbox
            name="project"
            label="Loyiha"
            sx={{ width: 250 }}
            options={PRODUCT_STOCK_OPTIONS}
          />
        </Stack>
      </Form>
    </Box>
  );

  const renderHead = () => (
    <>
      <Box
        sx={{
          py: 2,
          pr: 1,
          pl: 2.5,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Iconify icon="ic:round-filter-list" />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Filtrlash
          </Typography>
        </Stack>
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />
    </>
  );

  const onReset = () => {
    onResetPage();
    filterDrawer.onFalse();
  };

  const renderFooter = () => (
    <Stack width={1} sx={{ px: 2.5, pb: 3 }} justifyContent="flex-end" spacing={2} direction="row">
      <Button
        onClick={onReset}
        size="large"
        variant="outlined"
        endIcon={<Iconify icon="solar:restart-bold" />}
      >
        Tozalash
      </Button>
      <Button size="large" variant="contained" color="primary" sx={{ width: 'fit-content' }}>
        Saqlash
      </Button>
    </Stack>
  );

  return (
    <>
      <Button
        variant="outlined"
        onClick={filterDrawer.onTrue}
        startIcon={<Iconify icon="ic:round-filter-list" />}
      >
        Filtrlash
      </Button>

      <Drawer
        sx={{ zIndex: _Z_INDEXES.DRAWER }}
        anchor="top"
        open={filterDrawer.value}
        onClose={filterDrawer.onFalse}
      >
        {renderHead()}
        {filterContent()}
        <Divider sx={{ mb: 2 }} />
        {renderFooter()}
      </Drawer>
    </>
  );
}


