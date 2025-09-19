import { Box, CircularProgress, Stack } from '@mui/material';

const Progress = (props) => {
  return (
    <Stack justifyContent="center" alignItems="center" height="100vh" {...props}>
      <Box height={50} width={50}>
        <CircularProgress />
      </Box>
    </Stack>
  );
};


export default Progress;
