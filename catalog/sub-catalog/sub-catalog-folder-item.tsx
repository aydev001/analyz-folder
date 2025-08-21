import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';

import { CustomPopover } from 'src/components/custom-popover';
import { Iconify } from 'src/components/iconify';
import {
  FileItem,
  FileItemActions,
  FileItemIcon,
  FileItemInfo,
} from './sub-catalog-folder-file-item-slots';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useNavigate } from 'react-router';
import { paths } from 'src/routes/paths';
import { useCallback } from 'react';
import { useBoolean, usePopover, useCopyToClipboard } from 'minimal-shared/hooks';

import type { MouseEvent } from 'react';
import type { FileItemProps } from './sub-catalog-folder-file-item-slots';
import type { ICatalogFolder } from 'src/lib/requests/catalog/catalog.models';
import { SubCatalogFolderEdit } from './sub-catalog-folder-edit';

// ----------------------------------------------------------------------

type Props = FileItemProps & {
  onDelete: () => void;
  onEdit: (name: string) => void;
  isDeleting: boolean;
  folder: ICatalogFolder;
};

// ----------------------------------------------------------------------

export function SubCatalogFolderItem({
  sx,
  folder,
  onDelete,
  onEdit,
  isDeleting,
  ...other
}: Props) {
  const deleteDialog = useBoolean();
  const editFolderDialog = useBoolean();

  const navigate = useNavigate();

  const menuActions = usePopover();

  const { copy } = useCopyToClipboard();

  const handleCopy = useCallback(() => {}, [copy, folder]);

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
            menuActions.onClose();
            handleCopy();
          }}
        >
          <Iconify icon="eva:link-2-fill" />
          Copy Link
        </MenuItem>

        <MenuItem
          onClick={() => {
            menuActions.onClose();
            editFolderDialog.onTrue();
          }}
        >
          <Iconify icon="solar:pen-bold" />
          Edit
        </MenuItem>

        <Divider sx={{ borderStyle: 'dashed' }} />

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

  const renderDeleteDialog = () => (
    <ConfirmDialog
      open={deleteDialog.value}
      onClose={deleteDialog.onFalse}
      title="Papkani o'chirish"
      content="Haqiqatan ham o‘chirilsinmi?"
      action={
        <Button variant="contained" color="error" onClick={onDelete} loading={isDeleting}>
          O&apos;chirish
        </Button>
      }
    />
  );

  const onNavigate = (e: MouseEvent<HTMLDivElement, globalThis.MouseEvent>, slug: string) => {
    navigate(paths.dashboard.settings.catalog.subDetails(slug));
    e.stopPropagation();
  };

  return editFolderDialog.value ? (
    <SubCatalogFolderEdit onEdit={onEdit} open={editFolderDialog} projectId={folder.id} />
  ) : (
    <>
      <FileItem onClick={(e) => onNavigate(e, folder.id)} variant="outlined" sx={sx} {...other}>
        <FileItemIcon id={folder.id} />

        <FileItemInfo
          type="folder"
          title={folder.name}
          values={[`${folder.product_count || 0} ta mahsulot`]}
        />

        <FileItemActions
          id={folder.id}
          openMenu={menuActions.open}
          onClick={(e) => e.stopPropagation()}
          onOpenMenu={menuActions.onOpen}
        />
      </FileItem>

      {renderMenuActions()}

      {renderDeleteDialog()}
    </>
  );
}
