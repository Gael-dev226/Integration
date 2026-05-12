import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Alert,
    Box,
    Button,
    Checkbox,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from '@mui/material';
import { Add, Delete, Edit } from '@mui/icons-material';

export default function CrudPage({ title, endpoint, fields, columns, emptyLabel = 'Aucune donnee' }) {
    const [rows, setRows] = useState([]);
    const [options, setOptions] = useState({});
    const [form, setForm] = useState(() => initialForm(fields));
    const [editing, setEditing] = useState(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const selectFields = useMemo(() => fields.filter((field) => field.type === 'select'), [fields]);

    const showMessage = useCallback((message, severity = 'success') => {
        setSnackbar({ open: true, message, severity });
    }, []);

    const request = useCallback(async (url, init) => {
        const response = await fetch(url, {
            ...init,
            headers: {
                ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
                ...(init?.headers || {}),
            },
        });
        const contentType = response.headers.get('content-type') || '';
        const data = contentType.includes('application/json') ? await response.json() : null;

        if (!response.ok) {
            throw new Error(data?.message || 'Erreur serveur');
        }

        return data;
    }, []);

    const loadRows = useCallback(async () => {
        try {
            const data = await request(endpoint);
            setRows(Array.isArray(data) ? data : []);
        } catch (error) {
            showMessage(error.message || 'Erreur lors du chargement', 'error');
        }
    }, [endpoint, request, showMessage]);

    const loadOptions = useCallback(async () => {
        const nextOptions = {};
        await Promise.all(selectFields.map(async (field) => {
            const data = await request(field.endpoint);
            nextOptions[field.name] = Array.isArray(data) ? data : [];
        }));
        setOptions(nextOptions);
    }, [request, selectFields]);

    useEffect(() => {
        loadRows();
        loadOptions().catch((error) => showMessage(error.message || 'Erreur lors du chargement des listes', 'error'));
    }, [loadRows, loadOptions, showMessage]);

    const handleOpenCreate = () => {
        setEditing(null);
        setForm(initialForm(fields));
        setOpen(true);
    };

    const handleOpenEdit = (row) => {
        setEditing(row);
        setForm(fields.reduce((values, field) => {
            values[field.name] = field.type === 'date' && row[field.name]
                ? String(row[field.name]).slice(0, 10)
                : row[field.name] ?? defaultFieldValue(field);
            return values;
        }, {}));
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditing(null);
        setForm(initialForm(fields));
    };

    const handleChange = (field, value) => {
        setForm((current) => ({ ...current, [field.name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            const payload = fields.reduce((values, field) => {
                values[field.name] = normalizeFieldValue(field, form[field.name]);
                return values;
            }, {});
            await request(editing ? `${endpoint}/${editing.id}` : endpoint, {
                method: editing ? 'PUT' : 'POST',
                body: JSON.stringify(payload),
            });
            await loadRows();
            handleClose();
            showMessage(editing ? 'Modification effectuee avec succes' : 'Creation effectuee avec succes');
        } catch (error) {
            showMessage(error.message || 'Erreur lors de la sauvegarde', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (row) => {
        const label = row.libelle || row.nom || `#${row.id}`;
        if (!window.confirm(`Supprimer "${label}" ?`)) return;

        try {
            await request(`${endpoint}/${row.id}`, { method: 'DELETE' });
            await loadRows();
            showMessage('Suppression effectuee avec succes');
        } catch (error) {
            showMessage(error.message || 'Erreur lors de la suppression', 'error');
        }
    };

    return (
        <Box sx={{ width: '100%', ml: { xs: 0, md: 0 }, pr: 0 }}>
            <Container maxWidth={false} disableGutters sx={{ mt: { xs: 6, md: 5 }, mb: 6 }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 4,
                        border: 1,
                        borderColor: 'divider',
                        bgcolor: 'background.paper',
                        width: '100%',
                    }}
                >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, gap: 2 }}>
                        <Box sx={{ minWidth: 0 }}>
                            <Typography variant="h4" component="h1" sx={{ fontWeight: 750 }}>

                                {title}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                Gérez les informations en un clic.
                            </Typography>
                        </Box>

                        <Button variant="contained" startIcon={<Add />} onClick={handleOpenCreate} sx={{ px: 2.5 }}>
                            Ajouter
                        </Button>
                    </Box>


                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    {columns.map((column) => (
                                        <TableCell key={column.name}>{column.label}</TableCell>
                                    ))}
                                    <TableCell align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.map((row) => (
                                    <TableRow key={row.id}>
                                        {columns.map((column) => (
                                            <TableCell key={column.name}>{formatValue(row[column.name], column)}</TableCell>
                                        ))}
                                        <TableCell align="center">
                                            <IconButton color="primary" onClick={() => handleOpenEdit(row)}>
                                                <Edit />
                                            </IconButton>
                                            <IconButton color="error" onClick={() => handleDelete(row)}>
                                                <Delete />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {rows.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={columns.length + 1} align="center">
                                            {emptyLabel}
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                        <DialogTitle>{editing ? 'Modifier' : 'Ajouter'}</DialogTitle>
                        <Box component="form" onSubmit={handleSubmit}>
                            <DialogContent>
                                {fields.map((field) => renderField(field, form[field.name], options[field.name] || [], handleChange))}
                            </DialogContent>
                            <DialogActions>
                                <Button onClick={handleClose}>Annuler</Button>
                                <Button type="submit" variant="contained" disabled={loading}>
                                    {loading ? 'Enregistrement...' : 'Enregistrer'}
                                </Button>
                            </DialogActions>
                        </Box>
                    </Dialog>

                    <Snackbar
                        open={snackbar.open}
                        autoHideDuration={6000}
                        onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
                    >
                        <Alert
                            onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
                            severity={snackbar.severity}
                            sx={{ width: '100%' }}
                        >
                            {snackbar.message}
                        </Alert>
                    </Snackbar>
                </Paper>
            </Container>
        </Box>
    );
}

function renderField(field, value, options, onChange) {
    if (field.type === 'select') {
        return (
            <FormControl key={field.name} fullWidth margin="normal" required={!field.optional}>
                <InputLabel>{field.label}</InputLabel>
                <Select
                    label={field.label}
                    value={value ?? ''}
                    onChange={(event) => onChange(field, event.target.value)}
                >
                    {field.optional && <MenuItem value="">Aucun</MenuItem>}
                    {options.map((option) => (
                        <MenuItem key={option.id} value={option.id}>
                            {field.optionLabel ? field.optionLabel(option) : option.libelle}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
        );
    }

    if (field.type === 'checkbox') {
        return (
            <FormControlLabel
                key={field.name}
                sx={{ mt: 1 }}
                control={
                    <Checkbox
                        checked={Boolean(value)}
                        onChange={(event) => onChange(field, event.target.checked)}
                    />
                }
                label={field.label}
            />
        );
    }

    return (
        <TextField
            key={field.name}
            fullWidth
            margin="normal"
            label={field.label}
            type={field.type || 'text'}
            value={value ?? ''}
            onChange={(event) => onChange(field, event.target.value)}
            required={!field.optional}
            multiline={field.multiline}
            rows={field.multiline ? 3 : undefined}
            inputProps={field.inputProps}
            InputLabelProps={field.type === 'date' ? { shrink: true } : undefined}
        />
    );
}

function initialForm(fields) {
    return fields.reduce((values, field) => {
        values[field.name] = defaultFieldValue(field);
        return values;
    }, {});
}

function defaultFieldValue(field) {
    if (field.type === 'checkbox') return false;
    return '';
}

function normalizeFieldValue(field, value) {
    if (field.type === 'checkbox') return value ? 1 : 0;
    if (field.type === 'number' && value !== '') return Number(value);
    return value;
}

function formatValue(value, column) {
    if (column.type === 'boolean') return value ? 'Oui' : 'Non';
    if (column.type === 'date' && value) return String(value).slice(0, 10);
    return value ?? '-';
}
