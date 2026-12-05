"use client";
import { useState } from "react";
import * as client from "./client";

type Status = {
  mongo?: boolean;
  connected?: boolean;
  database?: string | null;
  connectionString?: string;
  note?: string;
};

export default function Connection() {
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState("");
  const readStatus = async () => {
    setError("");
    try {
      setStatus(await client.fetchStatus());
    } catch {
      setStatus(null);
      setError("Could not reach the server. Is Express running?");
    }
  };
  return (
    <div id="wd-lab6-connection" className="mb-6">
      <h3 className="text-xl font-semibold">MongoDB connection</h3>
      <p className="text-sm text-neutral-600">
        Server:{" "}
        <a id="wd-lab6-server-link" href={client.HTTP_SERVER} className="text-blue-600 underline">
          {client.HTTP_SERVER}
        </a>{" "}
        · Status route:{" "}
        <a id="wd-lab6-status-link" href={`${client.LAB6_API}/status`} className="text-blue-600 underline">
          /lab6/status
        </a>
      </p>
      <button
        type="button"
        id="wd-lab6-read-status"
        onClick={readStatus}
        className="mt-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Read connection status
      </button>
      {!status && !error && (
        <p className="mt-2 text-sm">Click to read the connection status.</p>
      )}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {status && (
        <div className="mt-2 text-sm">
          <p>
            Mongo:{" "}
            <span className={status.mongo ? "font-semibold text-green-700" : "font-semibold text-red-600"}>
              {status.mongo ? "connected" : "not connected"}
            </span>
            {status.database && <> · database <code>{status.database}</code></>}
          </p>
          <p>{status.note}</p>
          <pre className="mt-2 overflow-x-auto rounded bg-neutral-100 p-2 text-xs">
            {JSON.stringify(status, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}