import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Pagination
} from '@mui/material';
import {
  ArrowBack,
  Search,
  People,
  CheckCircle,
  Cancel
} from '@mui/icons-material';
import api from '../../services/api';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';

const UserManagementPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [confirmDialog, setConfirmDialog] = useState({ open: false, userId: null, isActive: null });
  const [updating, setUpdating] = useState(null);
  const [lang, setLang] = useState(getLanguage());

  useEffect(() => {
    const unsubscribe = onLanguageChange((newLang) => {
      setLang(newLang);
    });
    return unsubscribe;
  }, []);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '20'
      });
      if (roleFilter !== 'all') params.append('role', roleFilter);
      if (searchTerm) params.append('search', searchTerm);

      const response = await api.get(`/admin/users?${params}`);
      if (response.data.success) {
        setUsers(response.data.data.users);
        setTotalPages(response.data.data.pagination.pages);
      }
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  }, [page, roleFilter, searchTerm]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleStatusChange = (userId, currentStatus) => {
    setConfirmDialog({
      open: true,
      userId,
      isActive: !currentStatus
    });
  };

  const confirmStatusChange = async () => {
    if (!confirmDialog.userId) return;
    setUpdating(confirmDialog.userId);
    try {
      await api.patch(`/admin/users/${confirmDialog.userId}/status`, {
        is_active: confirmDialog.isActive
      });
      setConfirmDialog({ open: false, userId: null, isActive: null });
      loadUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update user status');
    } finally {
      setUpdating(null);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {t('admin.userManagement')}
          </Typography>
          <LanguageSwitcher />
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
        <Paper elevation={2} sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
              <People sx={{ fontSize: 28 }} />
              {t('admin.manageUsers')}
            </Typography>
          </Box>

          {/* Filters */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
            <TextField
              placeholder={t('admin.searchUsers')}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                )
              }}
              sx={{ flexGrow: 1, minWidth: 200 }}
            />
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>{t('admin.filterByRole')}</InputLabel>
              <Select
                value={roleFilter}
                label={t('admin.filterByRole')}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setPage(1);
                }}
              >
                <MenuItem value="all">{t('admin.allRoles')}</MenuItem>
                <MenuItem value="farmer">{t('admin.farmers')}</MenuItem>
                <MenuItem value="buyer">{t('admin.buyers')}</MenuItem>
                <MenuItem value="admin">{t('admin.admin')}</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Users Table */}
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : users.length === 0 ? (
            <Box sx={{ textAlign: 'center', p: 4 }}>
              <People sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                {t('admin.noUsers')}
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>{t('admin.id')}</TableCell>
                      <TableCell>{t('admin.name')}</TableCell>
                      <TableCell>{t('admin.phone')}</TableCell>
                      <TableCell>{t('admin.role')}</TableCell>
                      <TableCell>{t('admin.status')}</TableCell>
                      <TableCell>{t('admin.listingsCount')}</TableCell>
                      <TableCell>{t('admin.joinedDate')}</TableCell>
                      <TableCell align="center">{t('common.actions')}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.user_id} hover>
                        <TableCell>{user.user_id.substring(0, 8)}...</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.phone_number}</TableCell>
                        <TableCell>
                          <Chip
                            label={user.role}
                            size="small"
                            color={
                              user.role === 'admin' ? 'error' :
                              user.role === 'farmer' ? 'primary' :
                              'default'
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.is_active ? t('admin.active') : t('admin.inactive')}
                            size="small"
                            color={user.is_active ? 'success' : 'default'}
                          />
                        </TableCell>
                        <TableCell>{user.listings_count || 0}</TableCell>
                        <TableCell>{formatDate(user.created_at)}</TableCell>
                        <TableCell align="center">
                          <Switch
                            checked={user.is_active}
                            onChange={() => handleStatusChange(user.user_id, user.is_active)}
                            disabled={updating === user.user_id || user.role === 'admin'}
                            color="primary"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(e, value) => setPage(value)}
                    color="primary"
                  />
                </Box>
              )}
            </>
          )}
        </Paper>
      </Container>

      {/* Confirm Dialog */}
      <Dialog open={confirmDialog.open} onClose={() => setConfirmDialog({ open: false, userId: null, isActive: null })}>
        <DialogTitle>{t('common.confirm')}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {confirmDialog.isActive
              ? `Are you sure you want to activate this user?`
              : `Are you sure you want to deactivate this user?`}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog({ open: false, userId: null, isActive: null })}>
            {t('common.cancel')}
          </Button>
          <Button onClick={confirmStatusChange} color="primary" variant="contained">
            {t('common.confirm')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserManagementPage;

