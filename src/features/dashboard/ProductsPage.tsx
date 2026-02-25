import { Box, Typography } from '@mui/material';

export default function ProductsPage() {
    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" fontWeight={700} color="#111">Products</Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>Manage your product catalogue here.</Typography>
        </Box>
    );
}
