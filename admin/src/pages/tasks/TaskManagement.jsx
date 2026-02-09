import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Chip,
    IconButton,
    TextField,
    Button,
    alpha,
    LinearProgress
} from '@mui/material';
import {
    CheckCircle,
    Clock,
    PlayCircle,
    MessageSquare
} from 'lucide-react';

const TaskManagement = () => {
    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: 'Update product images for Summer Collection',
            description: 'Replace old images with new high-resolution photos',
            priority: 'high',
            status: 'pending',
            assignedBy: 'Super Admin',
            dueDate: '2026-02-10',
            notes: []
        },
        {
            id: 2,
            title: 'Process returns for Order #1220',
            description: 'Verify return items and update inventory',
            priority: 'medium',
            status: 'in_progress',
            assignedBy: 'Super Admin',
            dueDate: '2026-02-09',
            notes: ['Started verification process']
        },
        {
            id: 3,
            title: 'Review and approve new coupon requests',
            description: 'Check coupon validity and approve for marketing team',
            priority: 'low',
            status: 'pending',
            assignedBy: 'Super Admin',
            dueDate: '2026-02-12',
            notes: []
        },
    ]);

    const [newNote, setNewNote] = useState('');
    const [selectedTask, setSelectedTask] = useState(null);

    const getPriorityColor = (priority) => {
        const colors = { high: '#ef4444', medium: '#f59e0b', low: '#10b981' };
        return colors[priority] || '#64748b';
    };

    const getStatusColor = (status) => {
        const colors = { pending: '#f59e0b', in_progress: '#3b82f6', completed: '#10b981' };
        return colors[status] || '#64748b';
    };

    const handleStatusChange = (taskId, newStatus) => {
        setTasks(tasks.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
        ));
    };

    const addNote = (taskId) => {
        if (!newNote.trim()) return;
        setTasks(tasks.map(task =>
            task.id === taskId ? { ...task, notes: [...task.notes, newNote] } : task
        ));
        setNewNote('');
    };

    const getTaskStats = () => {
        return {
            total: tasks.length,
            pending: tasks.filter(t => t.status === 'pending').length,
            inProgress: tasks.filter(t => t.status === 'in_progress').length,
            completed: tasks.filter(t => t.status === 'completed').length
        };
    };

    const stats = getTaskStats();

    return (
        <Box>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Task Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    View and update your assigned tasks
                </Typography>
            </Box>

            {/* Task Stats */}
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2 }}>
                    <Typography variant="caption" color="text.secondary">Total Tasks</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>{stats.total}</Typography>
                </Paper>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2, border: '2px solid', borderColor: alpha('#f59e0b', 0.2) }}>
                    <Typography variant="caption" color="text.secondary">Pending</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#f59e0b' }}>{stats.pending}</Typography>
                </Paper>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2, border: '2px solid', borderColor: alpha('#3b82f6', 0.2) }}>
                    <Typography variant="caption" color="text.secondary">In Progress</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#3b82f6' }}>{stats.inProgress}</Typography>
                </Paper>
                <Paper sx={{ p: 2, flex: 1, borderRadius: 2, border: '2px solid', borderColor: alpha('#10b981', 0.2) }}>
                    <Typography variant="caption" color="text.secondary">Completed</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#10b981' }}>{stats.completed}</Typography>
                </Paper>
            </Stack>

            {/* Tasks List */}
            <Stack spacing={2}>
                {tasks.map((task) => (
                    <Paper key={task.id} sx={{ p: 3, borderRadius: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                            <Box sx={{ flex: 1 }}>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                        {task.title}
                                    </Typography>
                                    <Chip
                                        label={task.priority.toUpperCase()}
                                        size="small"
                                        sx={{
                                            bgcolor: alpha(getPriorityColor(task.priority), 0.1),
                                            color: getPriorityColor(task.priority),
                                            fontWeight: 700,
                                            fontSize: '0.7rem',
                                            height: 20
                                        }}
                                    />
                                </Stack>
                                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                    {task.description}
                                </Typography>
                                <Stack direction="row" spacing={2}>
                                    <Typography variant="caption" color="text.secondary">
                                        <strong>Assigned by:</strong> {task.assignedBy}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
                                    </Typography>
                                </Stack>
                            </Box>
                            <Chip
                                label={task.status.replace('_', ' ').toUpperCase()}
                                sx={{
                                    bgcolor: alpha(getStatusColor(task.status), 0.1),
                                    color: getStatusColor(task.status),
                                    fontWeight: 700,
                                    fontSize: '0.75rem'
                                }}
                            />
                        </Stack>

                        {/* Task Actions */}
                        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                            {task.status === 'pending' && (
                                <Button
                                    size="small"
                                    variant="outlined"
                                    startIcon={<PlayCircle size={16} />}
                                    onClick={() => handleStatusChange(task.id, 'in_progress')}
                                >
                                    Start Task
                                </Button>
                            )}
                            {task.status === 'in_progress' && (
                                <Button
                                    size="small"
                                    variant="contained"
                                    startIcon={<CheckCircle size={16} />}
                                    onClick={() => handleStatusChange(task.id, 'completed')}
                                >
                                    Mark Complete
                                </Button>
                            )}
                        </Stack>

                        {/* Notes Section */}
                        {task.notes.length > 0 && (
                            <Box sx={{ mt: 2, p: 2, bgcolor: alpha('#D4AF37', 0.05), borderRadius: 2 }}>
                                <Typography variant="caption" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>
                                    Notes:
                                </Typography>
                                {task.notes.map((note, idx) => (
                                    <Typography key={idx} variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
                                        • {note}
                                    </Typography>
                                ))}
                            </Box>
                        )}

                        {/* Add Note */}
                        {selectedTask === task.id ? (
                            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                                <TextField
                                    size="small"
                                    fullWidth
                                    placeholder="Add a note..."
                                    value={newNote}
                                    onChange={(e) => setNewNote(e.target.value)}
                                />
                                <Button size="small" onClick={() => addNote(task.id)}>Add</Button>
                                <Button size="small" onClick={() => setSelectedTask(null)}>Cancel</Button>
                            </Stack>
                        ) : (
                            <Button
                                size="small"
                                startIcon={<MessageSquare size={16} />}
                                onClick={() => setSelectedTask(task.id)}
                                sx={{ mt: 2 }}
                            >
                                Add Note
                            </Button>
                        )}
                    </Paper>
                ))}
            </Stack>

            {/* Restrictions Note */}
            <Paper sx={{ p: 2, mt: 3, bgcolor: alpha('#D4AF37', 0.1), borderRadius: 2 }}>
                <Typography variant="caption" color="text.secondary">
                    <strong>Note:</strong> Tasks are assigned by Super Admin. You can update status and add notes,
                    but cannot create, delete, or reassign tasks.
                </Typography>
            </Paper>
        </Box>
    );
};

export default TaskManagement;
