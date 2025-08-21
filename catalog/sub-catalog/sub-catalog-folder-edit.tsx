import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import { FileItem } from './sub-catalog-folder-file-item-slots';
import { CONFIG } from 'src/global-config';
import { useRef, useState } from 'react';

import type { UseBooleanReturn } from 'minimal-shared/hooks';
import type { KeyboardEvent, ChangeEvent } from 'react';

type EditProps = {
  projectId: string;
  open: UseBooleanReturn;
  onEdit: (name: string) => void;
};

export function SubCatalogFolderEdit({ onEdit, open }: EditProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [folderName, setFolderName] = useState<string>('');

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setFolderName(event.target.value);
  };

  const handleInputBlur = (): void => {
    open.onFalse();
    setFolderName('');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      onEdit(folderName.trim());
      open.onFalse();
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

  return renderAddFolder();
}
