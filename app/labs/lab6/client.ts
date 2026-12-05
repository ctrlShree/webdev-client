import axios from "axios";
export const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export const LAB6_API = `${HTTP_SERVER}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;

export type Todo = {
    _id: string;
    title: string;
    description?: string;
    completed: boolean;
};

export const fetchStatus = async () => {
    const { data } = await axios.get(`${LAB6_API}/status`);
    return data;
};

export const fetchTodos = async (): Promise<Todo[]> => {
    const { data } = await axios.get(TODOS_API);
    return data;
};

export const fetchCompletedTodos = async (): Promise<Todo[]> => {
    const { data } = await axios.get(`${TODOS_API}?completed=true`);
    return data;
};

export const fetchTodoById = async (todoId: string): Promise<Todo> => {
    const { data } = await axios.get(`${TODOS_API}/${todoId}`);
    return data;
};

export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
    const { data } = await axios.post(TODOS_API, todo);
    return data;
};

export const updateTodo = async (todo: Todo): Promise<Todo> => {
    const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
    return data;
};

export const deleteTodo = async (todoId: string) => {
    const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
    return data;
};

const USERS_API = `${HTTP_SERVER}/api/users`;

export type LabUser = {
    _id: string;
    username: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    role?: string;
};

export const findUsers = async (role: string, name: string): Promise<LabUser[]> => {
    let url = USERS_API;
    if (role) url += `?role=${encodeURIComponent(role)}`;
    else if (name) url += `?name=${encodeURIComponent(name)}`;
    const { data } = await axios.get(url);
    return data;
};

export const createUser = async (user: Record<string, unknown>): Promise<LabUser> => {
    const { data } = await axios.post(USERS_API, user);
    return data;
};

export const updateUser = async (user: Partial<LabUser> & { _id: string }): Promise<LabUser> => {
    const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
    return data;
};

export const deleteUser = async (userId: string) => {
    const { data } = await axios.delete(`${USERS_API}/${userId}`);
    return data;
};