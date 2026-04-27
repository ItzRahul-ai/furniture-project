import { useState } from "react";
import DashboardLayout from "./DashboardLayout";

const bookings = [
  {
    id: 1,
    avatar: "EA",
    name: "Eleanor Ashton",
    project: "The Metropolitan Penthouse",
    date: "Oct 24, 2024",
    amount: "$45,800",
    status: "Pending",
    statusColor: "text-[#b08b58] bg-[#b08b58]/10",
  },
  {
    id: 2,
    avatar: "JV",
    name: "Julian Voss",
    project: "Lakefront Summer House",
    date: "Oct 22, 2024",
    amount: "$28,900",
    status: "Approved",
    statusColor: "text-[#4a9e6b] bg-[#4a9e6b]/10",
  },
  {
    id: 3,
    avatar: "MC",
    name: "Moreau Chen",
    project: "Uptown Loft Redesign",
    date: "Oct 21, 2024",
    amount: "$12,600",
    status: "Pending",
    statusColor: "text-[#b08b58] bg-[#b08b58]/10",
  },
  {
    id: 4,
    avatar: "SL",
    name: "Sophia Laurent",
    project: "Boutique Hotel Lobby",
    date: "Oct 18, 2024",
    amount: "$65,900",
    status: "Pending",
    statusColor: "text-[#b08b58] bg-[#b08b58]/10",
  },
  {
    id: 5,
    avatar: "HB",
    name: "Harbour Burke",
    project: "Private Study Renovation",
    date: "Oct 18, 2024",
    amount: "$7,500",
    status: "Approved",
    statusColor: "text-[#4a9e6b] bg-[#4a9e6b]/10",
  },
];

const stats = [
  { id: "pending", label: "PENDING REQUESTS", value: "12" },
  { id: "revenue", label: "PROJECTED REVENUE", value: "$142.5k" },
  { id: "inwork", label: "AVG. IN WORK", value: "$18.2k" },
];

const BookingsPage = () => {
  const [search, setSearch] = useState("");
  const [approvedIds, setApprovedIds] = useState([2, 5]);

  const handleApprove = (id) => {
    setApprovedIds((prev) => [...prev, id]);
  };

  const filtered = bookings.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.project.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-[#e5e2dc] bg-[#f4f3f0] px-8 py-4">
        <div>
          <span className="font-body text-[9px] tracking-[0.24em] uppercase text-[#b08b58]">
            PORTFOLIO MANAGEMENT
          </span>
          <h1 className="font-display text-[32px] italic text-[#1a1a18] leading-tight">
            Bookings
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative hidden sm:block">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M8 8l2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search requests..."
              className="pl-8 pr-4 py-2 rounded-md border border-[#e0ddd8] bg-white font-body text-[10px] text-[#333] placeholder-[#bbb] focus:outline-none focus:border-[#b08b58] w-[180px]"
            />
          </div>
          <button className="flex items-center gap-2 rounded-md bg-[#1a1a18] px-4 py-2 font-body text-[9px] tracking-[0.18em] uppercase text-white hover:bg-black transition-colors">
            + New Project
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-8 pt-6 pb-2">
        <div className="grid grid-cols-3 gap-5">
          {stats.map((s) => (
            <div key={s.id} className="rounded-xl bg-white px-5 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.05)]">
              <p className="font-body text-[9px] tracking-[0.18em] uppercase text-[#aaa]">{s.label}</p>
              <p className="mt-2 font-display text-[28px] italic text-[#1a1a18] leading-none">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 px-8 py-5">
        <div className="rounded-xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)] overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 border-b border-[#f0ede8] px-5 py-3">
            {["CLIENT NAME", "LAST REQUESTED", "AMOUNT QUOTED", "STATUS", "ACTION"].map((h) => (
              <span key={h} className="font-body text-[8px] tracking-[0.18em] uppercase text-[#bbb]">
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          {filtered.map((booking, i) => {
            const isApproved = approvedIds.includes(booking.id);
            return (
              <div
                key={booking.id}
                className={`grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-5 py-3.5 ${
                  i < filtered.length - 1 ? "border-b border-[#f5f3f0]" : ""
                } hover:bg-[#faf9f7] transition-colors`}
              >
                {/* Client */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-8 w-8 flex-shrink-0 rounded-full bg-[#e8e3da] flex items-center justify-center font-body text-[9px] text-[#888] uppercase">
                    {booking.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="font-body text-[11px] text-[#1a1a18] truncate">{booking.name}</p>
                    <p className="font-body text-[9px] text-[#aaa] truncate">{booking.project}</p>
                  </div>
                </div>

                {/* Date */}
                <span className="font-body text-[10px] text-[#888]">{booking.date}</span>

                {/* Amount */}
                <span className="font-body text-[11px] font-medium text-[#1a1a18]">{booking.amount}</span>

                {/* Status */}
                <span className={`inline-flex w-fit font-body text-[9px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-full ${
                  isApproved ? "text-[#4a9e6b] bg-[#4a9e6b]/10" : booking.statusColor
                }`}>
                  {isApproved ? "Approved" : booking.status}
                </span>

                {/* Action */}
                <div className="flex items-center gap-2">
                  <button className="text-[#ccc] hover:text-[#888] transition-colors" aria-label="More">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="3" r="1" fill="currentColor" />
                      <circle cx="7" cy="7" r="1" fill="currentColor" />
                      <circle cx="7" cy="11" r="1" fill="currentColor" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleApprove(booking.id)}
                    disabled={isApproved}
                    className={`rounded-md px-3 py-1.5 font-body text-[8px] tracking-[0.16em] uppercase transition-colors ${
                      isApproved
                        ? "bg-[#e8e8e8] text-[#aaa] cursor-default"
                        : "bg-[#1a1a18] text-white hover:bg-black"
                    }`}
                  >
                    {isApproved ? "Approved" : "Approve"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="mt-5 flex items-center justify-between">
          <span className="font-body text-[9px] tracking-[0.14em] uppercase text-[#aaa]">
            Showing 1–{filtered.length} of {bookings.length} bookings
          </span>
          <div className="flex items-center gap-2">
            <button className="h-7 w-7 rounded-full border border-[#e0ddd8] flex items-center justify-center text-[#aaa] hover:border-[#b08b58] hover:text-[#b08b58] transition-colors">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M6 2L3 5l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="h-7 w-7 rounded-full bg-[#1a1a18] text-white font-body text-[10px]">1</button>
            <button className="h-7 w-7 rounded-full border border-[#e0ddd8] font-body text-[10px] text-[#888] hover:border-[#b08b58] transition-colors">2</button>
            <button className="h-7 w-7 rounded-full border border-[#e0ddd8] flex items-center justify-center text-[#aaa] hover:border-[#b08b58] hover:text-[#b08b58] transition-colors">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M4 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e5e2dc] px-8 py-4 flex items-center justify-between bg-[#f4f3f0]">
        <span className="font-body text-[9px] tracking-[0.18em] uppercase text-[#888]">THE CURATED CANVAS</span>
        <div className="flex flex-wrap gap-4">
          {["Privacy Policy", "Terms of Service", "Press Kit", "Contact"].map((l) => (
            <span key={l} className="font-body text-[8px] tracking-[0.12em] uppercase text-[#aaa] cursor-pointer hover:text-[#555] transition-colors">
              {l}
            </span>
          ))}
          <span className="font-body text-[8px] tracking-[0.1em] uppercase text-[#aaa]">
            © 2024 THE CURATED CANVAS. ALL RIGHTS RESERVED.
          </span>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BookingsPage;
