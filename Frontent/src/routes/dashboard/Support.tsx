import { createFileRoute } from '@tanstack/react-router'
import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Plus, X, Info } from 'lucide-react';

// --- Types ---
interface OutboxTicket {
  id: number;
  ticketNo: string;
  subject: string;
  message: string;

  priority: 'Urgent' | 'High' | 'Normal/Minor Impact' | 'Low/Informational';

  raiseDate: string;
  lastUpdate: string;
  status: 'Open' | 'Closed' | 'Pending';
}

interface InboxTicket {
  id: number;
  subject: string;
  message: string;
  date: string;
}

const SupportDashboard: React.FC = () => {
  // --- Modal State ---
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- State for Outbox ---
  const [outboxData, setOutboxData] = useState<OutboxTicket[]>([]);
  const [outboxSearch, setOutboxSearch] = useState('');
  const [outboxEntries, setOutboxEntries] = useState(10);
  const [outboxPage, setOutboxPage] = useState(1);

  // --- State for Inbox ---
  const [inboxData] = useState<InboxTicket[]>([]);
  const [inboxSearch, setInboxSearch] = useState('');
  const [inboxEntries, setInboxEntries] = useState(10);
  const [inboxPage, setInboxPage] = useState(1);

  // --- Logic for Outbox Filtering ---
  const filteredOutbox = useMemo(() => {
    return outboxData.filter(t => 
      t.subject.toLowerCase().includes(outboxSearch.toLowerCase()) ||
      t.ticketNo.toLowerCase().includes(outboxSearch.toLowerCase())
    );
  }, [outboxData, outboxSearch]);

  const outboxPaginated = filteredOutbox.slice(
    (outboxPage - 1) * outboxEntries,
    outboxPage * outboxEntries
  );

  // --- Logic for Inbox Filtering ---
  const filteredInbox = useMemo(() => {
    return inboxData.filter(t => 
      t.subject.toLowerCase().includes(inboxSearch.toLowerCase()) ||
      t.message.toLowerCase().includes(inboxSearch.toLowerCase())
    );
  }, [inboxData, inboxSearch]);

  const inboxPaginated = filteredInbox.slice(
    (inboxPage - 1) * inboxEntries,
    inboxPage * inboxEntries
  );

  const handleCreateTicket = (data: {
  subject: string;
  priority: OutboxTicket['priority'];
  message: string;
}) => {
  const newTicket: OutboxTicket = {
    id: Date.now(),
    ticketNo: 'AT' + Math.floor(Math.random() * 1000000000),
    subject: data.subject,
    message: data.message,
    priority: data.priority,
    raiseDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
    lastUpdate: '-',
    status: 'Open',
  };

  setOutboxData(prev => [newTicket, ...prev]);
};

  return (
    <div className="relative min-h-screen p-4 lg:p-8 font-sans text-slate-600">
      {/* Breadcrumb */}
      <nav className="mb-6 text-[13px] font-medium">
        <span className="text-slate-400">Dashboard / </span>
        <span className="text-[#4285F4]">Support</span>
      </nav>

      {/* Create New Ticket Button */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="w-full bg-[#1A56DB] hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md mb-8 flex items-center justify-center gap-2 transition-colors"
      >
        <Plus size={18} />
        Create New Ticket
      </button>

      {/* Tables Section */}
      <div className={isModalOpen ? 'blur-sm pointer-events-none' : ''}>
          {/* Outbox Table */}
          <TableSection 
            title="All Outbox Tickets"
            search={outboxSearch}
            setSearch={setOutboxSearch}
            entries={outboxEntries}
            setEntries={setOutboxEntries}
            totalCount={filteredOutbox.length}
            currentPage={outboxPage}
            setPage={setOutboxPage}
          >
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <TableHeader label="#" width="60px" />
                  <TableHeader label="Ticket No" />
                  <TableHeader label="Subject" />
                  <TableHeader label="Message" />
                  <TableHeader label="Priority" />
                  <TableHeader label="Raise Date" />
                  <TableHeader label="Last Update" />
                  <TableHeader label="Status" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {outboxPaginated.length > 0 ? (
                  outboxPaginated.map((item) => (
                    <tr key={item.id} className="border-b border-blue-50">
  <td className="p-3 text-center">{item.id}</td>
  <td className="p-3 text-center">{item.ticketNo}</td>
  <td className="p-3 text-center">{item.subject}</td>
  <td className="p-3 text-center">{item.message}</td>
  <td className="p-3 text-center">{item.priority}</td>
  <td className="p-3 text-center">{item.raiseDate}</td>
  <td className="p-3 text-center">{item.lastUpdate}</td>
  <td className="p-3 text-center">{item.status}</td>
</tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-4 text-center text-slate-500 font-medium">
                      No data available in table
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </TableSection>

          <div className="h-8" />

          {/* Inbox Table */}
          <TableSection 
            title="All Inbox Tickets"
            search={inboxSearch}
            setSearch={setInboxSearch}
            entries={inboxEntries}
            setEntries={setInboxEntries}
            totalCount={filteredInbox.length}
            currentPage={inboxPage}
            setPage={setInboxPage}
          >
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#EBF3FE] text-[#4285F4] text-[13px] font-bold">
                  <TableHeader label="#" width="60px" />
                  <TableHeader label="Subject" />
                  <TableHeader label="Message" />
                  <TableHeader label="Date" border={false} />
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {inboxPaginated.length > 0 ? (
                  inboxPaginated.map((item) => (
                    <tr key={item.id} className="border-b border-blue-50"></tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-slate-500 font-medium"></td>
                  </tr>
                )}
              </tbody>
            </table>
          </TableSection>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <TicketModal
  onClose={() => setIsModalOpen(false)}
  onSubmit={handleCreateTicket}
/>
      )}
    </div>
  );
};

// --- Modal Component ---
const TicketModal: React.FC<{ 
  onClose: () => void; 
  onSubmit: (data: any) => void 
}> = ({ onClose, onSubmit }) => {

  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState<OutboxTicket['priority']>('Urgent');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSubmit({
      subject,
      priority,
      message,
    });

    setSubject('');
    setPriority('Urgent');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl">

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h3 className="text-lg font-bold text-slate-700">
            Create a new ticket
          </h3>

          <button
            onClick={onClose}
            className="bg-red-600 text-white rounded-full p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Subject Dropdown */}
          <div>
            <label className="text-sm font-bold text-blue-500">
              Subject
            </label>

            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border rounded-lg p-3 mt-1"
              required
            >
              <option value="">Select One</option>
              <option value="General">General</option>
              <option value="Financial">Financial</option>
              <option value="Withdrawal">Withdrawal</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Priority Dropdown */}
          <div>
            <label className="text-sm font-bold text-blue-500">
              Priority
            </label>

            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as OutboxTicket['priority'])
              }
              className="w-full border rounded-lg p-3 mt-1"
            >
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Normal/Minor Impact">
                Normal/Minor Impact
              </option>
              <option value="Low/Informational">
                Low/Informational
              </option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="text-sm font-bold text-blue-500">
              Message
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full border rounded-lg p-3 mt-1"
              placeholder="Enter Message"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-gray-500"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[#6343FF] text-white px-6 py-2 rounded-lg font-bold"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
// --- Table Helper Components ---
const TableSection: React.FC<{
  title: string; search: string; setSearch: (v: string) => void;
  entries: number; setEntries: (v: number) => void;
  totalCount: number; currentPage: number; setPage: React.Dispatch<React.SetStateAction<number>>;
  children: React.ReactNode;
}> = ({ title, search, setSearch, entries, setEntries, totalCount, currentPage, setPage, children }) => {
  const startEntry = totalCount === 0 ? 0 : (currentPage - 1) * entries + 1;
  const endEntry = Math.min(currentPage * entries, totalCount);

  return (
    <div className="bg-[#EBF5FF] rounded-2xl border border-blue-200 p-1 md:p-4 shadow-sm">
      <div className="bg-white rounded-xl border border-blue-100 overflow-hidden">
        <div className="bg-[#EBF3FE] px-4 py-3 border-b border-blue-100 font-bold text-slate-800 text-[15px]">{title}</div>
        <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-[14px]">
            <span>Show</span>
            <select value={entries} onChange={(e) => { setEntries(Number(e.target.value)); setPage(1); }} className="border border-slate-300 rounded px-1 py-1 outline-none min-w-[60px]">
              <option value={10}>10</option><option value={25}>25</option><option value={50}>50</option>
            </select>
            <span>entries</span>
          </div>
          <div className="flex items-center gap-2 text-[14px] w-full md:w-auto">
            <span className="font-medium">Search:</span>
            <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="border border-slate-400 rounded px-2 py-1 flex-1 md:w-64 outline-none focus:ring-1 focus:ring-blue-400 h-8" />
          </div>
        </div>
        <div className="overflow-x-auto">{children}</div>
        <div className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-blue-50 text-[14px]">
          <p>Showing {startEntry} to {endEntry} of {totalCount} entries</p>
          <div className="flex items-center gap-4">
            <button disabled={currentPage === 1} onClick={() => setPage(p => p - 1)} className="font-medium text-slate-500 hover:text-blue-600 disabled:opacity-40">Previous</button>
            <div className="flex border rounded overflow-hidden"><span className="px-3 py-1.5 bg-[#EBF3FE] text-[#4285F4] font-bold border-r border-slate-200 min-w-[34px] text-center">{currentPage}</span></div>
            <button disabled={totalCount <= currentPage * entries} onClick={() => setPage(p => p + 1)} className="font-medium text-slate-500 hover:text-blue-600 disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const TableHeader: React.FC<{ label: string; border?: boolean; width?: string }> = ({ label, border = true, width }) => (
  <th style={{ width }} className={`px-4 py-3 border-blue-200 text-center cursor-pointer group select-none ${border ? 'border-r' : ''}`}>
    <div className="flex items-center justify-center gap-1">
      {label}
      <div className="flex flex-col text-[8px] opacity-20 group-hover:opacity-100 transition-opacity">
        <ChevronUp size={10} strokeWidth={4} />
        <ChevronDown size={10} strokeWidth={4} />
      </div>
    </div>
  </th>
);

export const Route = createFileRoute('/dashboard/Support')({
  component: SupportDashboard,
})