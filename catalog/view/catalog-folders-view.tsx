import Collapse from '@mui/material/Collapse';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import { useBoolean } from 'minimal-shared/hooks';
import { CatalogFolderAdd } from '../catalog-folder-add';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { CatalogPanel } from '../catalog-panel';
import { CatalogFoldersSkeleton } from '../catalog-folder-skleton';
import catalogRequests from 'src/lib/requests/catalog/catalog.requests';
import { CatalogFolderItem } from '../catalog-folder-item';

// ----------------------------------------------------------

type EditParams = {
  id: string;
  name: string;
};

// ----------------------------------------------------------

export function CatalogFoldersView() {
  const foldersCollapse = useBoolean();
  const newFolderDialog = useBoolean();

  const { data: folders, isLoading } = useQuery({
    queryKey: ['catalog_folders'],
    queryFn: () => catalogRequests.getCatalogFolders(),
  });

  const queryClient = useQueryClient();
  const {
    mutate: onDeleteItem,
    variables: deleteVariables,
    isPending: isDeleting,
  } = useMutation({
    mutationKey: ['catalog_delete_folder'],
    mutationFn: (id: string) => catalogRequests.deleteCatalogFolder(id),
    onSuccess: () => {
      toast.success("Papka o'chirildi");
      queryClient.invalidateQueries({ queryKey: ['catalog_folders'] });
    },
    onError: () => {
      toast.error('Xatolik');
    },
  });

  const { mutate: onFolderEdit } = useMutation({
    mutationKey: ['catalog_folder_edit'],
    mutationFn: (data: EditParams) =>
      catalogRequests.updateCatalogFolder(data.id, { name: data.name }),
    onSuccess: () => {
      toast.success('Papka yangilandi');
      queryClient.invalidateQueries({ queryKey: ['catalog_folders'] });
    },
    onError: () => {
      toast.error('Xatolik');
    },
  });

  if (isLoading) {
    return <CatalogFoldersSkeleton />;
  }
  const renderFolders = () => (
    <>
      <CatalogPanel
        title="Mahsulotlar katalogi"
        subtitle={`${folders?.data.length} ta papka`}
        onOpen={newFolderDialog.onTrue}
        collapse={foldersCollapse.value}
        onCollapse={foldersCollapse.onToggle}
      />

      <Collapse in={!foldersCollapse.value} unmountOnExit>
        <Box
          sx={{
            gap: 3,
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
          }}
        >
          {folders?.data?.map((folder) => (
            <CatalogFolderItem
              key={folder.id}
              folder={folder}
              onEdit={(e) => onFolderEdit({ id: folder.id, name: e })}
              onDelete={() => onDeleteItem(folder.id)}
              isDeleting={isDeleting && deleteVariables === folder.id}
            />
          ))}
          <CatalogFolderAdd />
        </Box>
      </Collapse>
    </>
  );

  return (
    <>
      {renderFolders()}

      <Divider sx={{ my: 5, borderStyle: 'dashed' }} />
    </>
  );
}
