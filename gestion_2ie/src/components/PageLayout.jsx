import React from 'react';
import { Box } from '@mui/material';

export default function PageLayout({ children }) {
    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '100vh',
                overflowX: 'hidden',
                overflowY: 'auto',
                px: { xs: 1.5, md: 3 },
                py: { xs: 8, md: 6 },
                boxSizing: 'border-box',
            }}
        >
            {children}
        </Box>
    );
}

