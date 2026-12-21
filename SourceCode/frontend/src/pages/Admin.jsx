import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert,
  Badge,
  Box,
  Button,
  Chip,
  FormControlLabel,
  Paper,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import AddBoxIcon from '@mui/icons-material/AddBox';
import InventoryIcon from '@mui/icons-material/Inventory';
import ForumIcon from '@mui/icons-material/Forum';
import lunarTheme from '../theme';
import {
  answerQuestion,
  createProduct,
  getAdminQuestions,
  getProducts,
  getSession,
  updateStock
} from '../services/api';
import '../styles/Admin.css';

const EMPTY_PRODUCT = { name: '', description: '', price: '', coinAmount: '', stock: '' };

export default function Admin() {
  const session = getSession();
  const [tab, setTab] = useState(0);
  const [unansweredCount, setUnansweredCount] = useState(0);

  // Admin değilse sayfayı gösterme (asıl koruma backend'de: API 403 döner)
  if (session?.role !== 'admin') {
    return (
      <main className="admin-page">
        <ThemeProvider theme={lunarTheme}>
          <Paper className="admin-panel" sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h5" gutterBottom>Admins only</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Please log in with an admin account to open the control room.
            </Typography>
            <Button component={Link} to="/home" variant="outlined">Back to Home</Button>
          </Paper>
        </ThemeProvider>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <ThemeProvider theme={lunarTheme}>
        <div className="admin-header">
          <span className="admin-kicker">LUNARCANA CONTROL ROOM</span>
          <h1 className="admin-title">Admin Dashboard</h1>
          <p className="admin-subtitle">Signed in as {session.email}</p>
        </div>

        <Paper className="admin-panel">
          <Tabs
            value={tab}
            onChange={(_, value) => setTab(value)}
            variant="fullWidth"
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab icon={<AddBoxIcon />} iconPosition="start" label="Add Product" />
            <Tab icon={<InventoryIcon />} iconPosition="start" label="Stock" />
            <Tab
              icon={
                <Badge badgeContent={unansweredCount} color="error">
                  <ForumIcon />
                </Badge>
              }
              iconPosition="start"
              label="Messages"
            />
          </Tabs>

          <Box sx={{ p: { xs: 2, md: 4 } }}>
            {tab === 0 && <AddProductTab />}
            {tab === 1 && <StockTab />}
            {tab === 2 && <MessagesTab onCountChange={setUnansweredCount} />}
          </Box>
        </Paper>
      </ThemeProvider>
    </main>
  );
}

/* ---------- Sekme 1: Ürün ekleme ---------- */
function AddProductTab() {
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const change = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      const created = await createProduct({
        name: form.name.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        coinAmount: Number(form.coinAmount),
        stock: Number(form.stock)
      });
      setStatus({ type: 'success', text: `"${created.name}" was added (ID ${created.id}).` });
      setForm(EMPTY_PRODUCT);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom>Add a new Moon Coin bundle</Typography>
      <Stack spacing={2}>
        <TextField label="Product name" value={form.name} onChange={change('name')} required fullWidth />
        <TextField
          label="Description"
          value={form.description}
          onChange={change('description')}
          multiline
          minRows={2}
          fullWidth
        />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Price (TL)" type="number" value={form.price} onChange={change('price')} required fullWidth />
          <TextField label="Moon Coins" type="number" value={form.coinAmount} onChange={change('coinAmount')} required fullWidth />
          <TextField label="Stock" type="number" value={form.stock} onChange={change('stock')} required fullWidth />
        </Stack>
        {status.text && <Alert severity={status.type}>{status.text}</Alert>}
        <Box>
          <Button type="submit" variant="contained" size="large" disabled={saving}>
            {saving ? 'Saving...' : 'Add Product'}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}

/* ---------- Sekme 2: Stok güncelleme ---------- */
function StockTab() {
  const [products, setProducts] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });

  const load = () =>
    getProducts()
      .then((data) => {
        setProducts(data);
        setDrafts(Object.fromEntries(data.map((p) => [p.id, p.stock])));
      })
      .catch((err) => setStatus({ type: 'error', text: err.message }));

  useEffect(() => {
    load();
  }, []);

  const save = async (product) => {
    try {
      await updateStock(product.id, Number(drafts[product.id]));
      setStatus({ type: 'success', text: `Stock for "${product.name}" is now ${drafts[product.id]}.` });
      load();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>Update stock quantities</Typography>
      {status.text && <Alert severity={status.type} sx={{ mb: 2 }}>{status.text}</Alert>}
      <Stack spacing={1.5}>
        {products.map((p) => (
          <Paper key={p.id} variant="outlined" className="admin-row">
            <Box sx={{ flex: 1, minWidth: 160 }}>
              <Typography sx={{ fontWeight: 700 }}>{p.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {Number(p.price)} TL · {p.coinAmount} coins
              </Typography>
            </Box>
            <Chip
              label={p.stock > 0 ? `In stock: ${p.stock}` : 'Out of stock'}
              color={p.stock > 0 ? 'success' : 'error'}
              variant="outlined"
            />
            <TextField
              label="New stock"
              type="number"
              size="small"
              value={drafts[p.id] ?? ''}
              onChange={(e) => setDrafts({ ...drafts, [p.id]: e.target.value })}
              sx={{ width: 120 }}
            />
            <Button
              variant="contained"
              onClick={() => save(p)}
              disabled={drafts[p.id] === '' || Number(drafts[p.id]) === p.stock}
            >
              Save
            </Button>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}

/* ---------- Sekme 3: Kullanıcı mesajlarına cevap ---------- */
function MessagesTab({ onCountChange }) {
  const [questions, setQuestions] = useState([]);
  const [onlyUnanswered, setOnlyUnanswered] = useState(true);
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });

  const load = () => {
    getAdminQuestions(onlyUnanswered)
      .then(setQuestions)
      .catch((err) => setStatus({ type: 'error', text: err.message }));
    getAdminQuestions(true)
      .then((list) => onCountChange(list.length))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onlyUnanswered]);

  const send = async (question) => {
    try {
      await answerQuestion(question.id, (answers[question.id] || '').trim());
      setStatus({ type: 'success', text: `Answer sent to ${question.username}.` });
      setAnswers({ ...answers, [question.id]: '' });
      load();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6">User questions</Typography>
        <FormControlLabel
          control={
            <Switch checked={onlyUnanswered} onChange={(e) => setOnlyUnanswered(e.target.checked)} />
          }
          label="Only unanswered"
        />
      </Stack>

      {status.text && <Alert severity={status.type} sx={{ mb: 2 }}>{status.text}</Alert>}

      {questions.length === 0 && (
        <Typography color="text.secondary">No questions to show. ✦</Typography>
      )}

      <Stack spacing={2}>
        {questions.map((q) => (
          <Paper key={q.id} variant="outlined" sx={{ p: 2.5 }}>
            <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: 'wrap' }}>
              <Chip label={q.productName} color="primary" size="small" />
              <Chip label={q.username} size="small" variant="outlined" />
              <Chip
                label={new Date(q.createdAt).toLocaleString('en-US')}
                size="small"
                variant="outlined"
              />
            </Stack>

            <Typography sx={{ fontWeight: 600, mb: 1.5 }}>Q: {q.question}</Typography>

            {q.answer && (
              <Alert severity="success" sx={{ mb: 1.5 }}>
                A: {q.answer}
              </Alert>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <TextField
                label={q.answer ? 'Edit answer' : 'Write an answer'}
                size="small"
                fullWidth
                value={answers[q.id] ?? ''}
                onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
              />
              <Button
                variant="contained"
                onClick={() => send(q)}
                disabled={(answers[q.id] || '').trim().length < 3}
              >
                Send
              </Button>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}
