import type { BoxProps } from '@mui/material/Box';
import type { UsePopoverReturn } from 'minimal-shared/hooks';
import type { AvatarGroupProps } from '@mui/material/AvatarGroup';
import type { FileThumbnailProps } from 'src/components/file-thumbnail';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import type { PaperProps } from '@mui/material/Paper';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import { styled, useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { CONFIG } from 'src/global-config';

import { Iconify } from 'src/components/iconify';
import { FileThumbnail } from 'src/components/file-thumbnail';
import type { IFileManager } from 'src/types/file';
import { _Z_INDEXES } from 'src/_mock';

// ----------------------------------------------------------------------

export type FileItemProps = React.ComponentProps<typeof FileItem>;

export const FileItem = styled(Paper, {
  shouldForwardProp: (prop: string) => !['selected', 'sx'].includes(prop),
})<{ selected?: boolean }>(({ selected, theme }) => {
  const hoverStyles = {
    boxShadow: theme.vars.customShadows.z20,
    backgroundColor: theme.vars.palette.background.paper,
  };

  return {
    display: 'flex',
    position: 'relative',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(1.5),
    padding: theme.spacing(2.5),
    backgroundColor: 'transparent',
    borderRadius: Number(theme.shape.borderRadius) * 2,
    '&:hover': hoverStyles,
    ...(selected && hoverStyles),
  };
});

// ----------------------------------------------------------------------

export type FileItemIconProps = BoxProps & {
  fileType?: FileThumbnailProps['file'];
};

export function FileItemIcon({ id, sx, fileType, onChange, ...other }: FileItemIconProps) {
  const renderIcon = () =>
    fileType ? (
      <FileThumbnail file={fileType} sx={{ width: 1, height: 1 }} />
    ) : (
      <Box
        component="img"
        src={`${CONFIG.assetsDir}/assets/icons/files/ic-folder.svg`}
        sx={{ width: 1, height: 1, filter: 'invert(0.8)' }}
      />
    );

  return (
    <Box
      sx={[
        {
          width: 36,
          height: 36,
          display: 'inline-flex',
          zIndex: _Z_INDEXES.DRAWER,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      {renderIcon()}
    </Box>
  );
}

// ----------------------------------------------------------------------

export type FileItemInfoProps = BoxProps & {
  values: string[];
  type: 'file' | 'recent-file' | 'folder';
};

export function FileItemInfo({ type, title, values, sx, ...other }: FileItemInfoProps) {
  const renderTitle = () => (
    <Typography
      variant={['file', 'recent-file'].includes(type) ? 'subtitle2' : 'subtitle1'}
      sx={[
        (theme) => ({
          wordBreak: 'break-all',
          ...theme.mixins.maxLine({
            line: type === 'file' ? 2 : 1,
            persistent: type === 'file' ? theme.typography.subtitle2 : undefined,
          }),
        }),
      ]}
    >
      {title}
    </Typography>
  );

  const renderDetails = () => (
    <Stack
      divider={
        <Box
          component="span"
          sx={{ width: 2, height: 2, flexShrink: 0, borderRadius: '50%', bgcolor: 'currentColor' }}
        />
      }
      sx={[
        (theme) => ({
          gap: 0.75,
          flexDirection: 'row',
          alignItems: 'center',
          typography: 'caption',
          color: 'text.disabled',
          '& span': {
            '&:last-of-type': { ...theme.mixins.maxLine({ line: 1 }) },
            '&:not(:last-of-type)': { whiteSpace: 'nowrap' },
          },
        }),
      ]}
    >
      {values.map((value) => (
        <span key={value}>{value}</span>
      ))}
    </Stack>
  );

  return (
    <Box
      sx={[
        {
          gap: 0.5,
          width: 1,
          display: 'flex',
          flexDirection: 'column',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      {renderTitle()}
      {renderDetails()}
    </Box>
  );
}

// ----------------------------------------------------------------------

export type FileItemActionsProps = BoxProps & {
  openMenu: UsePopoverReturn['open'];
  onOpenMenu: UsePopoverReturn['onOpen'];
};

export function FileItemActions({
  sx,
  id,
  onChange,
  openMenu,
  onOpenMenu,
  ...other
}: FileItemActionsProps) {
  return (
    <Box
      sx={[
        {
          top: 8,
          right: 8,
          display: 'flex',
          position: 'absolute',
          alignItems: 'center',
          zIndex: _Z_INDEXES.DRAWER,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      <IconButton color={openMenu ? 'inherit' : 'default'} onClick={onOpenMenu}>
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>
    </Box>
  );
}

// ----------------------------------------------------------------------

export type FileItemAvatarProps = AvatarGroupProps & {
  sharedUsers: IFileManager['shared'];
};

export function FileItemAvatar({ sharedUsers, sx, ...other }: FileItemAvatarProps) {
  if (!sharedUsers?.length) {
    return null;
  }

  return (
    <AvatarGroup
      max={3}
      sx={[
        {
          display: 'inline-flex',
          [`& .${avatarGroupClasses.avatar}`]: {
            width: 24,
            height: 24,
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      {sharedUsers.map((person) => (
        <Avatar key={person.id} alt={person.name} src={person.avatarUrl} />
      ))}
    </AvatarGroup>
  );
}

// ----------------------------------------------------------------------

type FileAddItemPlaceholder = PaperProps & {};

export function FileAddItemPlaceholder({ sx, ...other }: FileAddItemPlaceholder) {
  const theme = useTheme();

  return (
    <FileItem
      variant="outlined"
      sx={{
        cursor: 'pointer',
        borderStyle: 'dashed',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: theme.palette.text.disabled,
        gap: 1,
        ...sx,
      }}
      {...other}
    >
      <Iconify
        icon="solar:add-folder-bold-duotone"
        sx={{ color: 'primary.main' }}
        width={40}
        height={40}
      />
      <Typography variant="subtitle2" sx={{ color: 'text.disabled' }}>
        Yangi katalog qo&apos;shish
      </Typography>
    </FileItem>
  );
}
