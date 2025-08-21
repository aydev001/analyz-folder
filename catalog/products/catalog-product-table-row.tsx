import { useBoolean, usePopover } from 'minimal-shared/hooks';

import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomPopover } from 'src/components/custom-popover';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import type { ICatalogProducts } from 'src/lib/requests/catalog-products/catalog-products.models';
import { CatalogProductUpdateDrawer } from './catalog-product-table-edit';


type Props = {
  row: ICatalogProducts;
  selected: boolean;
  onSelectRow: () => void;
  onDeleteRow: () => void;
};

export function CatalogProductTableRow({ row, selected, onSelectRow, onDeleteRow }: Props) {
  const menuActions = usePopover();
  const editDialog = useBoolean();
  const deleteDialog = useBoolean();

  const renderMenuActions = () => (
    <CustomPopover
      open={menuActions.open}
      anchorEl={menuActions.anchorEl}
      onClose={menuActions.onClose}
      slotProps={{ arrow: { placement: 'right-top' } }}
    >
      <MenuList>
        <MenuItem
          onClick={() => {
            editDialog.onTrue();
            menuActions.onClose();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Tahrirlash
        </MenuItem>

        <Divider style={{ borderStyle: 'dashed' }} />

        <MenuItem
          onClick={() => {
            deleteDialog.onTrue();
            menuActions.onClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <Iconify icon="solar:trash-bin-trash-bold" />
          O&apos;chirish
        </MenuItem>
      </MenuList>
    </CustomPopover>
  );
  const renderEditDialog = () => (
    <CatalogProductUpdateDrawer
      open={editDialog.value}
      onClose={editDialog.onFalse}
      product={row}
    />
  );

  const renderDeleteDialog = () => (
    <ConfirmDialog
      open={deleteDialog.value}
      onClose={deleteDialog.onFalse}
      title="Delete"
      content="Are you sure want to delete?"
      action={
        <Button variant="contained" color="error" onClick={onDeleteRow}>
          Delete
        </Button>
      }
    />
  );

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>
        <TableCell padding="checkbox">
          <Checkbox
            checked={selected}
            onClick={onSelectRow}
            slotProps={{
              input: {
                id: `${row.id}-checkbox`,
                'aria-label': `${row.id} checkbox`,
              },
            }}
          />
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          <Label variant="soft" color="secondary">
            {row.type}
          </Label>{' '}
          {row.name}
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.unity.value}</TableCell>

        <TableCell>
          <IconButton color={menuActions.open ? 'inherit' : 'default'} onClick={menuActions.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      {renderMenuActions()}
      {renderEditDialog()}
      {renderDeleteDialog()}
    </>
  );
}
