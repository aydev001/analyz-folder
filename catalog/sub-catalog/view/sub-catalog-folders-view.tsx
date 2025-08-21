import Collapse from '@mui/material/Collapse';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import { useBoolean } from 'minimal-shared/hooks';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { SubCatalogFoldersSkeleton } from '../sub-catalog-folder-skleton';
import subCatalogRequests from 'src/lib/requests/sub-catalog/sub-catalog.requests';
import { SubCatalogPanel } from '../sub-catalog-panel';
import { SubCatalogFolderAdd } from '../sub-catalog-folder-add';
import { SubCatalogFolderItem } from '../sub-catalog-folder-item';

// ----------------------------------------------------------

type EditParams = {
  id: string;
  name: string;
  folderId: string;
};

// ----------------------------------------------------------

export function SubCatalogFoldersView({ folderId }: { folderId: string }) {
  const foldersCollapse = useBoolean();
  const newFolderDialog = useBoolean();

  const { data: folders, isLoading } = useQuery({
    queryKey: ['sub_catalog_folders', folderId],
    queryFn: () => subCatalogRequests.getSubCatalogFolders(folderId),
  });

  const queryClient = useQueryClient();
  const {
    mutate: onDeleteItem,
    variables: deleteVariables,
    isPending: isDeleting,
  } = useMutation({
    mutationKey: ['sub_catalog_delete_folder'],
    mutationFn: (id: string) => subCatalogRequests.deleteSubCatalogFolder(id),
    onSuccess: () => {
      toast.success("Papka o'chirildi");
      queryClient.invalidateQueries({ queryKey: ['sub_catalog_folders'] });
    },
    onError: () => {
      toast.error('Xatolik');
    },
  });

  const { mutate: onFolderEdit } = useMutation({
    mutationKey: ['sub_catalog_folder_edit', folderId],
    mutationFn: (data: EditParams) =>
      subCatalogRequests.updateSubCatalogFolder(data.id, { name: data.name, folder: folderId }),
    onSuccess: () => {
      toast.success('Papka yangilandi');
      queryClient.invalidateQueries({ queryKey: ['sub_catalog_folders'] });
    },
    onError: () => {
      toast.error('Xatolik');
    },
  });

  if (isLoading) {
    return <SubCatalogFoldersSkeleton />;
  }
  const renderFolders = () => (
    <>
      <SubCatalogPanel
        title="Mahsulotlar katalogi (Bo'lim)"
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
            <SubCatalogFolderItem
              key={folder.id}
              folder={folder}
              onEdit={(e) => onFolderEdit({ id: folder.id, name: e, folderId })}
              onDelete={() => onDeleteItem(folder.id)}
              isDeleting={isDeleting && deleteVariables === folder.id}
            />
          ))}
          <SubCatalogFolderAdd folderId={folderId} />
        </Box>
      </Collapse>
    </>
  );

  return (
    <>
      {renderFolders()}

      <Divider sx={{ my: 4, borderStyle: 'dashed' }} />
    </>
  );
}
