import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export function SubCatalogFoldersSkeleton() {
  return (
    <Stack gap={2}>
      <Skeleton sx={{ width: 200, height: 30 }} />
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
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
        <Skeleton sx={{ height: 136, width: 1 }} />
      </Box>
    </Stack>
  );
}
