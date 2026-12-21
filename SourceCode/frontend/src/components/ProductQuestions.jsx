import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import lunarTheme from '../theme';
import { askQuestion, getProductQuestions, getSession } from '../services/api';

/**
 * Bir ürünün soru-cevap penceresi.
 * Herkes soruları ve cevapları görebilir; soru sormak için giriş gerekir.
 */
export default function ProductQuestions({ product, onClose }) {
  const [questions, setQuestions] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sending, setSending] = useState(false);

  const isLoggedIn = Boolean(getSession()?.token);

  const load = () =>
    getProductQuestions(product.id)
      .then(setQuestions)
      .catch((err) => setError(err.message));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSending(true);
    try {
      await askQuestion(product.id, text.trim());
      setText('');
      setSuccess('Your question was sent. An admin will answer soon.');
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <ThemeProvider theme={lunarTheme}>
      <Dialog open onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontFamily: "'Cinzel', serif", pr: 6 }}>
          Questions about {product.name}
          <IconButton onClick={onClose} sx={{ position: 'absolute', right: 12, top: 12 }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {isLoggedIn ? (
            <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
              <TextField
                label="Ask a question about this bundle"
                value={text}
                onChange={(e) => setText(e.target.value)}
                multiline
                minRows={2}
                fullWidth
                required
              />
              <Button
                type="submit"
                variant="contained"
                sx={{ mt: 1.5 }}
                disabled={sending || text.trim().length < 3}
              >
                {sending ? 'Sending...' : 'Send Question'}
              </Button>
            </Box>
          ) : (
            <Alert severity="info" sx={{ mb: 3 }}>
              Log in to ask a question about this bundle.
            </Alert>
          )}

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          {questions.length === 0 ? (
            <Typography color="text.secondary">No questions yet. Be the first to ask!</Typography>
          ) : (
            <Stack divider={<Divider flexItem />} spacing={2}>
              {questions.map((q) => (
                <Box key={q.id}>
                  <Typography variant="body2" color="text.secondary">
                    {q.username} · {new Date(q.createdAt).toLocaleString('en-US')}
                  </Typography>
                  <Typography sx={{ fontWeight: 600, mt: 0.5 }}>Q: {q.question}</Typography>

                  {q.answer ? (
                    <Box sx={{ mt: 1, pl: 2, borderLeft: '3px solid', borderColor: 'primary.main' }}>
                      <Typography>A: {q.answer}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Answered by Lunarcana · {new Date(q.answeredAt).toLocaleString('en-US')}
                      </Typography>
                    </Box>
                  ) : (
                    <Chip label="Waiting for answer" size="small" sx={{ mt: 1 }} />
                  )}
                </Box>
              ))}
            </Stack>
          )}
        </DialogContent>
      </Dialog>
    </ThemeProvider>
  );
}
