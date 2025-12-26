import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Badge,
  Paper,
  CircularProgress,
  Chip
} from '@mui/material';
import { ArrowBack, Message } from '@mui/icons-material';
import { messageService } from '../../services/messageService';
import { authService } from '../../services/authService';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { t, getLanguage, onLanguageChange } from '../../i18n';

const ConversationsListPage = () => {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState(getLanguage());
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    const unsubscribe = onLanguageChange((newLang) => {
      setLang(newLang);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    loadConversations();
    // Refresh conversations every 10 seconds
    const interval = setInterval(loadConversations, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadConversations = async () => {
    try {
      const response = await messageService.getConversations();
      if (response.success) {
        setConversations(response.data.conversations || []);
      }
    } catch (error) {
      console.error('Failed to load conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return t('common.justNow');
    if (minutes < 60) return `${minutes}${t('common.minAgo')}`;
    if (hours < 24) return `${hours}${t('common.hoursAgo')}`;
    if (days < 7) return `${days}${t('common.daysAgo')}`;
    return date.toLocaleDateString();
  };

  const handleConversationClick = (partnerId) => {
    const role = currentUser.role;
    navigate(`/${role}/chat/${partnerId}`);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            {t('chat.conversations')}
          </Typography>
          <LanguageSwitcher />
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 2, mb: 4 }}>
        <Paper elevation={2}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
              <CircularProgress />
            </Box>
          ) : conversations.length === 0 ? (
            <Box sx={{ textAlign: 'center', p: 4 }}>
              <Message sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {t('chat.noConversations')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t('chat.noConversationsDesc')}
              </Typography>
            </Box>
          ) : (
            <List>
              {conversations.map((conv, index) => (
                <ListItem
                  key={conv.partner.user_id}
                  button
                  onClick={() => handleConversationClick(conv.partner.user_id)}
                  sx={{
                    borderBottom: index < conversations.length - 1 ? '1px solid #e0e0e0' : 'none',
                    '&:hover': {
                      bgcolor: 'action.hover'
                    }
                  }}
                >
                  <ListItemAvatar>
                    <Badge
                      badgeContent={conv.unreadCount > 0 ? conv.unreadCount : null}
                      color="error"
                    >
                      <Avatar
                        src={conv.partner.profile_image_url}
                        alt={conv.partner.name}
                        sx={{ bgcolor: 'primary.main' }}
                      >
                        {conv.partner.name?.charAt(0)?.toUpperCase() || 'U'}
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1" component="span">
                          {conv.partner.name}
                        </Typography>
                        {conv.unreadCount > 0 && (
                          <Chip
                            label={conv.unreadCount}
                            size="small"
                            color="error"
                            sx={{ height: 20, fontSize: '0.7rem' }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            fontWeight: conv.unreadCount > 0 ? 600 : 400
                          }}
                        >
                          {conv.lastMessage.message_content}
                        </Typography>
                        {conv.lastMessage.listing && (
                          <Chip
                            label={`${t('chat.listing')}: ${conv.lastMessage.listing.crop_name}`}
                            size="small"
                            sx={{ mt: 0.5, height: 20, fontSize: '0.65rem' }}
                          />
                        )}
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                          {formatTime(conv.lastMessage.created_at)}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </Paper>
      </Container>
    </>
  );
};

export default ConversationsListPage;

