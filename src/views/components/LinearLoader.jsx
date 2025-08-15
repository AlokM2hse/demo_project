import { Box, LinearProgress, Stack } from '@mui/material';

const LinearLoader = (props) => {
  return (
    <Stack justifyContent="center" alignItems="center" height="100vh" {...props}>
      <Box width={'50vw'}>
        <LinearProgress />
      </Box>
    </Stack>
  );
};

export default LinearLoader;
