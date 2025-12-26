import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Avatar
} from '@mui/material';
import { ArrowBack, Send } from '@mui/icons-material';
import { messageService } from '../../services/messageService';
import { authService } from '../../services/authService';

const ChatPage = () => {
  const { user_id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { listingId } = location.state || {};
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadMessages();
    // Poll for new messages every 5 seconds
    const interval = setInterval(loadMessages, 5000);
    return () => clearInterval(interval);
  }, [user_id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadMessages = async () => {
    try {
      const response = await messageService.getMessages(user_id);
      if (response.success) {
        setMessages(response.data.messages);
      }
    } catch (error) {
      console.error('Failed to load messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);
    try {
      await messageService.sendMessage({
        receiver_id: user_id, // Keep as string (MongoDB ObjectId)
        listing_id: listingId || null,
        message_content: newMessage
      });
      setNewMessage('');
      loadMessages();
    } catch (error) {
      console.error('Send message error:', error);
      alert(error.response?.data?.message || 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={() => navigate(-1)}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Chat
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 2, mb: 2, height: 'calc(100vh - 200px)' }}>
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
            {loading ? (
              <Typography>Loading messages...</Typography>
            ) : messages.length === 0 ? (
              <Typography color="text.secondary" align="center">
                No messages yet. Start the conversation!
              </Typography>
            ) : (
              <List>
                {messages.map((message) => {
                  const isOwn = message.sender?.user_id === currentUser?.user_id;
                  return (
                    <ListItem
                      key={message.message_id}
                      sx={{
                        justifyContent: isOwn ? 'flex-end' : 'flex-start',
                        mb: 1
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: isOwn ? 'row-reverse' : 'row',
                          alignItems: 'flex-start',
                          gap: 1,
                          maxWidth: '70%'
                        }}
                      >
                        <Avatar sx={{ bgcolor: isOwn ? 'primary.main' : 'grey.500' }}>
                          {message.sender?.name?.charAt(0).toUpperCase()}
                        </Avatar>
                        <Paper
                          elevation={1}
                          sx={{
                            p: 2,
                            bgcolor: isOwn ? 'primary.light' : 'grey.100',
                            borderRadius: 2
                          }}
                        >
                          <Typography variant="body2" color="text.secondary">
                            {message.sender?.name}
                          </Typography>
                          <Typography variant="body1">{message.message_content}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(message.created_at).toLocaleTimeString()}
                          </Typography>
                        </Paper>
                      </Box>
                    </ListItem>
                  );
                })}
                <div ref={messagesEndRef} />
              </List>
            )}
          </Box>

          <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
            <form onSubmit={handleSendMessage}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  size="small"
                  disabled={sending}
                />
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Send />}
                  disabled={sending || !newMessage.trim()}
                >
                  Send
                </Button>
              </Box>
            </form>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default ChatPage;

