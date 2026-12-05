"use client";
import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import { useAccountContext, type User } from "../../../account/AccountContext";

const input = "rounded border border-neutral-300 px-2 py-1 text-sm";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const { currentUser, setCurrentUser } = useAccountContext();
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [section, setSection] = useState("");
  const [editing, setEditing] = useState(false);

  const fetchUser = async () => {
    if (!uid) return;
    const next = await client.findUserById(uid);
    setUser(next ?? {});
    setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
    setEmail(next?.email ?? "");
    setRole(next?.role ?? "STUDENT");
    setSection(next?.section ?? "");
  };
  useEffect(() => {
    if (uid) void fetchUser();
    
  }, [uid]);
  if (!uid) return null;

  const saveUser = async () => {
    const [firstName, ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ") || user.lastName || "";
    const saved = await client.updateUser({
      _id: uid,
      firstName,
      lastName,
      email,
      role,
      section,
    });
    setUser(saved);
    setEditing(false);
    if (currentUser && currentUser._id === uid) setCurrentUser(saved);
    onClose();
  };

  const deleteUser = async (userId: string) => {
    await client.deleteUser(userId);
    onClose();
  };

  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm overflow-y-auto bg-white p-4 shadow">
      <button onClick={onClose} type="button" className="wd-close-details absolute end-2 top-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="mx-auto text-7xl text-neutral-500" />
      </div>
      <hr className="my-2" />
      <div className="text-lg text-red-700">
        {!editing && (
          <FaPencil onClick={() => setEditing(true)} className="wd-edit float-end mt-2 cursor-pointer text-base" />
        )}
        {editing && (
          <FaCheck onClick={() => void saveUser()} className="wd-save float-end me-2 mt-2 cursor-pointer text-base" />
        )}
        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name cursor-pointer">
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void saveUser();
            }}
            className={`wd-edit-name w-2/3 ${input}`}
          />
        )}
      </div>
      <div className="mt-2 space-y-1 text-sm">
        <div>
          <b>Email:</b>{" "}
          {editing ? (
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className={`wd-edit-email ${input}`} />
          ) : (
            <span className="wd-email">{user.email}</span>
          )}
        </div>
        <div>
          <b>Roles:</b>{" "}
          {editing ? (
            <select value={role} onChange={(e) => setRole(e.target.value)} className={`wd-edit-role ${input}`}>
              <option value="STUDENT">Students</option>
              <option value="TA">Assistants</option>
              <option value="FACULTY">Faculty</option>
              <option value="ADMIN">Administrators</option>
            </select>
          ) : (
            <span className="wd-roles">{user.role}</span>
          )}
        </div>
        <div>
          <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
        </div>
        <div>
          <b>Section:</b>{" "}
          {editing ? (
            <input value={section} onChange={(e) => setSection(e.target.value)}
              className={`wd-edit-section w-24 ${input}`} />
          ) : (
            <span className="wd-section">{user.section}</span>
          )}
        </div>
        <div>
          <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
        </div>
      </div>
      <hr className="my-3" />
      <button onClick={() => void deleteUser(uid)} type="button"
        className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white">
        Delete
      </button>
      <button onClick={onClose} type="button"
        className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm">
        Cancel
      </button>
    </div>
  );
}