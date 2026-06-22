import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import API from '../api/axios';

const getLocalTasks = () => {
    return JSON.parse(localStorage.getItem('mock_tasks') || '[]');
}
const saveLocalTasks = (tasks) => {
    localStorage.setItem('mock_tasks', JSON.stringify(tasks));
}

// Get all user tasks
export const useGetTasks = () => {
    return useQuery({
        queryKey: ['tasks'],
        queryFn: async () => {
            // const { data } = await API.get('/tasks');
            await new Promise(resolve => setTimeout(resolve, 300))
            return getLocalTasks();
        }
    });
};

// Post a Task
export const useCreateTasks = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (taskData) => {

            await new Promise(resolve => setTimeout(resolve, 300))
            const userTasks = getLocalTasks();

            const newTask = {
                id: crypto.randomUUID(),
                title: taskData.title,
                description: taskData.description || '',
                status: taskData.status || 'TODO',
                createdAt: new Date().toISOString()
            };
            userTasks.push(newTask);
            saveLocalTasks(userTasks);
            // const { data } = await API.post('/tasks', taskData);
            return newTask;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
    })
};

// Patch update column/status
export const useUpdateTaskStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, status }) => {
            // const { data } = await API.patch(`/tasks/${id}/status`, { status });
            await new Promise(resolve => setTimeout(resolve, 300));
            const tasks = getLocalTasks();

            const updatedTasks = tasks.map(task => task.id === id ? { ...task, status: status } : task);
            saveLocalTasks(updatedTasks);
            return { id, status };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    });
};

// Delete task
export const useDeleteTask = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id) => {
            // const { data } = await API.delete(`/tasks/${id}`);
            await new Promise(resolve => setTimeout(resolve, 150));
            const tasks = getLocalTasks();
            const filteredTask = tasks.filter(task => task.id !== id);
            saveLocalTasks(filteredTask);

            return { id };
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        }
    });
};

// GET /tasks/:id — fetch full task
export const useGetTaskDetails = (id) => {
    return useQuery({
        queryKey: ['tasks', id],
        queryFn: async () => {
            if (!id) return null;
            //   const { data } = await API.get(`/tasks/${id}`);
            await new Promise(resolve => setTimeout(resolve, 300))
            const tasks = getLocalTasks();
            const filteredTask = tasks.find((task) => task.id === id) || null;
            return filteredTask;
        },
        enabled: !!id,
    });
};

// PUT /tasks/:id — save full edit
export const useUpdateTaskFull = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ taskData, id }) => {
            console.log("taskData", taskData);
            
            await new Promise(resolve => setTimeout(resolve, 300));
            const tasks = getLocalTasks();
            const existingTask = tasks.find(task => task.id === id) || {};
            const updatedTaskObject = { ...existingTask, ...taskData };
            const updatedTasks = tasks.map(task => task.id === id ? updatedTaskObject : task); 
            saveLocalTasks(updatedTasks);
            return updatedTaskObject;
        },
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            queryClient.setQueryData(['tasks', variables.id], data);
            queryClient.invalidateQueries({ queryKey: ['tasks', variables.id] });
        }
    })
}

// POST /tasks/:id/comments — add note
export const useAddTaskComment = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ taskId, text }) => {
            await new Promise(resolve => setTimeout(resolve, 300));
            const tasks = getLocalTasks();

            const newComment = {
                id: crypto.randomUUID(), // or Date.now().toString()
                text: text,
                createdAt: new Date().toISOString()
            };

            const updatedTasks = tasks.map(task => {
                if (task.id === taskId) {
                    return {
                        ...task,
                        comments: [...(task.comments || []), newComment]
                    }
                }
                return task;
            })

            saveLocalTasks(updatedTasks);
            return { taskId, newComment };
        },
        onSuccess: (data, variables) => {    // variables: payload, data: backend api responce
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            queryClient.invalidateQueries({ queryKey: ['tasks', variables.taskId] });
        }
    })
}

// DELETE /comments/:id — remove note
export const useDeleteTaskComment = (taskId) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (commentId) => {
            await new Promise(resolve => setTimeout(resolve, 300));
            const tasks = getLocalTasks();
            const updatedTasks = tasks.map(task => {
                if (task.id === taskId) {
                    return {
                        ...task,
                        comments: (task.comments || []).filter(comment => comment.id !== commentId)
                    }
                }
                return task;
            })
            saveLocalTasks(updatedTasks);
            return { taskId, commentId };
        },
        onSuccess: (data, variables) => {
            queryClient.invalidateQueries({ queryKey: ['tasks', taskId] });
        }
    })
}