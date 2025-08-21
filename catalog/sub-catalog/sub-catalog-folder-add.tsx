import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import { useBoolean } from 'minimal-shared/hooks';
import { FileAddItemPlaceholder, FileItem } from './sub-catalog-folder-file-item-slots';
import { CONFIG } from 'src/global-config';
import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { KeyboardEvent, ChangeEvent } from 'react';
import subCatalogRequests from 'src/lib/requests/sub-catalog/sub-catalog.requests';

export function SubCatalogFolderAdd({ folderId }: { folderId: string }) {
  const addFolder = useBoolean();
  const inputRef = useRef<HTMLInputElement>(null);
  const [folderName, setFolderName] = useState<string>('');
  const queryClient = useQueryClient();

  const { mutate: onFolderAdd } = useMutation({
    mutationKey: ['sub_catalog_folder_add'],
    mutationFn: (name: string) => subCatalogRequests.createSubCatalogFolder(name, folderId),
    onSuccess: () => {
      toast.success('Papka yaratildi');
      queryClient.invalidateQueries({ queryKey: ['sub_catalog_folders'] });
    },
    onError: () => {
      toast.error('Xatolik');
    },
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setFolderName(event.target.value);
  };

  const handleInputBlur = (): void => {
    addFolder.onFalse();
    setFolderName('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      onFolderAdd(folderName.trim());
      addFolder.onFalse();
      setFolderName('');
    }
  };

  const renderIcon = () => (
    <Box
      sx={[
        {
          width: 36,
          height: 36,
          display: 'inline-flex',
        },
      ]}
    >
      <Box
        component="img"
        src={`${CONFIG.assetsDir}/assets/icons/files/ic-folder.svg`}
        sx={{ width: 1, height: 1, filter: 'invert(0.8)' }}
      />
    </Box>
  );

  const renderTextField = () => (
    <TextField
      ref={inputRef}
      size="small"
      hiddenLabel
      placeholder="Papka nomini kiriting"
      autoFocus
      value={folderName}
      onChange={handleInputChange}
      onBlur={handleInputBlur}
      onKeyDown={handleKeyDown}
    />
  );

  const renderAddFolder = () => (
    <FileItem variant="outlined">
      {renderIcon()}
      {renderTextField()}
    </FileItem>
  );

  const renderAddPlaceholder = () => <FileAddItemPlaceholder onClick={addFolder.onTrue} />;

  return addFolder.value ? renderAddFolder() : renderAddPlaceholder();
}
