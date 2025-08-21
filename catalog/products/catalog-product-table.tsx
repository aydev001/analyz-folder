import { Box, Card, IconButton, Table, TableBody, Tooltip } from '@mui/material';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import type { TableHeadCellProps } from 'src/components/table';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustom,
  TableSelectedAction,
  useTable,
} from 'src/components/table';
import type { ICatalogProducts } from 'src/lib/requests/catalog-products/catalog-products.models';
import { useBoolean, useSetState } from 'minimal-shared/hooks';
import { CatalogProductTableRow } from './catalog-product-table-row';
import { CatalogProductTableToolbar } from './catalog-product-table-slots';
import type { IUserTableFilters } from 'src/types/user';

// ----------------------------------------------------------------------
const TABLE_HEAD: TableHeadCellProps[] = [
  { id: 'name', label: 'Resurs turi va nomi', width: 250 },
  { id: 'unit', label: 'Birligi', width: 120 },
  { id: 'actions', label: 'Actions', width: 88 },
];
// ----------------------------------------------------------------------

export interface ICatalogProductTableProps {
  products: ICatalogProducts[];
  type: 'catalog' | 'subCatalog';
}

export function CatalogProductTable({ products }: ICatalogProductTableProps) {
  const table = useTable();
  const handleDeleteRow = (id: string) => {};
  const dataFiltered = products;
  const filters = useSetState<IUserTableFilters>({ name: '', role: [], status: 'all' });

  const confirmDialog = useBoolean();
  const notFound = !dataFiltered.length;

  return (
    <Card>
      <CatalogProductTableToolbar filters={filters} onResetPage={table.onResetPage} />
      <Box sx={{ position: 'relative' }}>
        <TableSelectedAction
          dense={table.dense}
          numSelected={table.selected.length}
          rowCount={dataFiltered.length}
          onSelectAllRows={(checked) =>
            table.onSelectAllRows(
              checked,
              dataFiltered.map((row) => row.id)
            )
          }
          action={
            <Tooltip title="Delete">
              <IconButton color="primary" onClick={confirmDialog.onTrue}>
                <Iconify icon="solar:trash-bin-trash-bold" />
              </IconButton>
            </Tooltip>
          }
        />

        <Scrollbar>
          <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
            <TableHeadCustom
              order={table.order}
              orderBy={table.orderBy}
              headCells={TABLE_HEAD}
              rowCount={dataFiltered.length}
              numSelected={table.selected.length}
              onSort={table.onSort}
              onSelectAllRows={(checked) =>
                table.onSelectAllRows(
                  checked,
                  dataFiltered.map((row) => row.id)
                )
              }
            />

            <TableBody>
              {dataFiltered
                .slice(
                  table.page * table.rowsPerPage,
                  table.page * table.rowsPerPage + table.rowsPerPage
                )
                .map((row) => (
                  <CatalogProductTableRow
                    key={row.id}
                    row={row}
                    selected={table.selected.includes(row.id)}
                    onSelectRow={() => table.onSelectRow(row.id)}
                    onDeleteRow={() => handleDeleteRow(row.id)}
                  />
                ))}

              <TableEmptyRows
                height={table.dense ? 56 : 56 + 20}
                emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
              />

              <TableNoData notFound={notFound} />
            </TableBody>
          </Table>
        </Scrollbar>

        <TablePaginationCustom
          page={table.page}
          dense={table.dense}
          count={dataFiltered.length}
          rowsPerPage={table.rowsPerPage}
          onPageChange={table.onChangePage}
          onChangeDense={table.onChangeDense}
          onRowsPerPageChange={table.onChangeRowsPerPage}
        />
      </Box>
    </Card>
  );
}
