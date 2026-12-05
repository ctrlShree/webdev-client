"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as coursesClient from "../../../client";
import * as accountClient from "../../../../account/client";
import { emptyUser, useAccountContext, type User } from "../../../../account/AccountContext";
import PeopleTable from "../Table";

const field = "rounded border border-neutral-300 px-2 py-1 text-sm";

export default function PeopleTablePage() {
  const params = useParams<{ cid: string }>();
  const cid = String(params.cid);
  const { currentUser } = useAccountContext();
  const canEdit = currentUser?.role !== "STUDENT";
  const [users, setUsers] = useState<Partial<User>[]>([]);
  const [person, setPerson] = useState<User>(emptyUser);

  const fetchUsers = async () => {
    const enrolled = await coursesClient.findUsersForCourse(cid);
    setUsers(enrolled);
  };
  useEffect(() => {
    void fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cid]);

  const addPerson = async () => {
    const firstName = person.firstName.trim();
    const lastName = person.lastName.trim();
    if (!firstName && !lastName) return;
    const username =
      person.username ||
      `${firstName}${lastName}`.toLowerCase().replace(/[^a-z0-9]/g, "") + Date.now();
    const created = await accountClient.createUser({
      firstName,
      lastName,
      loginId: person.loginId,
      role: person.role,
      username,
      password: "password123",
    });
    await coursesClient.enrollUserInCourse(created._id, cid);
    setPerson(emptyUser);
    await fetchUsers();
  };

  const removePerson = async (userId: string) => {
    await coursesClient.unenrollUserFromCourse(userId, cid);
    await fetchUsers();
  };

  return (
    <div id="wd-people">
      {canEdit && (
        <div id="wd-add-person" className="mb-4 flex flex-wrap items-center gap-2">
          <input
            id="wd-person-first-name"
            placeholder="First name"
            value={person.firstName}
            onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
            className={field}
          />
          <input
            id="wd-person-last-name"
            placeholder="Last name"
            value={person.lastName}
            onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
            className={field}
          />
          <input
            id="wd-person-login-id"
            placeholder="Login ID"
            value={person.loginId}
            onChange={(e) => setPerson({ ...person, loginId: e.target.value })}
            className={field}
          />
          <select
            id="wd-person-role"
            value={person.role}
            onChange={(e) => setPerson({ ...person, role: e.target.value })}
            className={field}
          >
            <option value="STUDENT">Student</option>
            <option value="TA">Assistant</option>
            <option value="FACULTY">Faculty</option>
          </select>
          <button
            id="wd-add-person-click"
            type="button"
            onClick={() => void addPerson()}
            className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            + People
          </button>
        </div>
      )}
      <PeopleTable
        users={users}
        fetchUsers={() => void fetchUsers()}
        onRemove={canEdit ? (userId) => void removePerson(userId) : undefined}
      />
    </div>
  );
}