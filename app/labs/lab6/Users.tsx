"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
import type { LabUser } from "./client";

const control = "rounded border border-neutral-300 px-2 py-1 text-sm";

export default function Users() {
  const [users, setUsers] = useState<LabUser[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const run = async (action: () => Promise<void>) => {
    setError("");
    try {
      await action();
    } catch {
      setError("Request failed. Is Express running and connected to Mongo?");
    }
  };
  const load = (r: string, n: string) =>
    run(async () => setUsers(await client.findUsers(r, n)));

  useEffect(() => {
    void load("", "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filterByRole = (next: string) => {
    setRole(next);
    setName("");
    void load(next, "");
  };
  const filterByName = (next: string) => {
    setName(next);
    setRole("");
    void load("", next);
  };
  const create = () =>
    run(async () => {
      const user = await client.createUser({
        username: `lab6user${Date.now()}`,
        password: "password123",
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        email: "new.user@example.com",
        role: "STUDENT",
      });
      setUsers([...users, user]);
    });
  const startEdit = (user: LabUser) => {
    setEditingId(user._id);
    setDraft(`${user.firstName ?? ""} ${user.lastName ?? ""}`.trim());
  };
  const save = (userId: string) =>
    run(async () => {
      const [firstName, ...rest] = draft.trim().split(" ");
      const saved = await client.updateUser({
        _id: userId,
        firstName,
        lastName: rest.join(" "),
      });
      setUsers(users.map((u) => (u._id === userId ? saved : u)));
      setEditingId(null);
    });
  const remove = (userId: string) =>
    run(async () => {
      await client.deleteUser(userId);
      setUsers(users.filter((u) => u._id !== userId));
    });

  return (
    <div id="wd-lab6-users" className="mb-6">
      <h3 className="text-xl font-semibold">Users</h3>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <button type="button" id="wd-lab6-create-user" onClick={create}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">
          + Users
        </button>
        <input
          id="wd-lab6-filter-by-name"
          value={name}
          onChange={(e) => filterByName(e.target.value)}
          placeholder="Search people"
          className={`w-48 ${control}`}
        />
        <select
          id="wd-lab6-filter-by-role"
          value={role}
          onChange={(e) => filterByRole(e.target.value)}
          className={control}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full max-w-3xl border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Email</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="odd:bg-neutral-50">
                <td className="p-2">
                  {editingId === user._id ? (
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") void save(user._id);
                      }}
                      className={control}
                    />
                  ) : (
                    <span onClick={() => startEdit(user)} className="cursor-pointer">
                      {user.firstName} {user.lastName}
                    </span>
                  )}
                </td>
                <td className="p-2">{user.role}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2 text-nowrap">
                  {editingId === user._id ? (
                    <button type="button" onClick={() => save(user._id)}
                      className="rounded bg-blue-600 px-2 py-0.5 text-xs text-white">
                      Save
                    </button>
                  ) : (
                    <button type="button" onClick={() => startEdit(user)}
                      className="rounded bg-neutral-200 px-2 py-0.5 text-xs">
                      Edit
                    </button>
                  )}
                  <button type="button" onClick={() => remove(user._id)}
                    className="ms-2 rounded bg-red-600 px-2 py-0.5 text-xs text-white">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}