"use client";

import { useState } from "react";

type Note = {
  anchor: string;
  note: string;
  approval: "client-cleared";
};

export function OffTheRecordToggle({ notes }: { notes: Note[] }) {
  const [offRecord, setOffRecord] = useState(false);
  return (
    <section className={`record-switcher${offRecord ? " is-off-record" : ""}`} aria-label="Reading mode">
      <div className="record-switcher__bar">
        <span className="folio">READING MODE</span>
        <button
          className="record-switcher__control"
          type="button"
          role="switch"
          aria-checked={offRecord}
          onClick={() => setOffRecord((value) => !value)}
        >
          <span>{offRecord ? "Off the record" : "On the record"}</span>
          <span className="record-switcher__track" aria-hidden="true"><span /></span>
        </button>
      </div>
      <p className="record-switcher__discretion">Only client-cleared notes are shared off the record.</p>
      <div className="record-switcher__notes" aria-live="polite" aria-atomic="true">
        {offRecord ? (
          notes.length ? (
            notes.map((note, index) => (
              <aside className="margin-note" key={`${note.anchor}-${index}`}>
                <span>{note.anchor}</span>
                <p>{note.note}</p>
              </aside>
            ))
          ) : (
            <p className="record-switcher__empty">No client-cleared margin notes are published for this study.</p>
          )
        ) : (
          <p className="record-switcher__empty">The approved public account is shown.</p>
        )}
      </div>
      <span className="sr-only" aria-live="polite">{offRecord ? "Off the record notes shown." : "On the record view shown."}</span>
    </section>
  );
}
