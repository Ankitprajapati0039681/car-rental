import { useState } from "react";

/**
 * Profile Page (Admin/Sub-Admin) - Demo UI
 * - View profile
 * - Edit profile in modal
 * - Avatar placeholder + basic fields
 * - Password section (UI only)
 *
 * Replace demo handlers with Firebase/API later.
 */

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Field({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value || "—"}</div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
      {children}
    </span>
  );
}

export default function ProfilePage() {
  // Demo current user
  const [profile, setProfile] = useState({
    fullName: "Admin",
    email: "admin@drivesphere.com",
    phone: "+91 99999 11111",
    role: "Admin",
    company: "DriveSphere",
    location: "Delhi, India",
    bio: "Managing subscribers, cars, and booking requests.",
  });

  const [isEditOpen, setIsEditOpen] = useState(false);

  // Edit form state
  const [form, setForm] = useState(profile);

  function openEdit() {
    setForm(profile);
    setIsEditOpen(true);
  }

  function closeEdit() {
    setIsEditOpen(false);
  }

  function onSave(e) {
    e.preventDefault();

    // TODO: Replace with Firebase/API update
    // Example: await updateDoc(doc(db, "users", uid), form)

    setProfile(form);
    setIsEditOpen(false);
  }

  function onPasswordSave(e) {
    e.preventDefault();
    // TODO: Replace with auth password update
    alert("Password updated (demo)");
  }

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <div className="mx-auto max-w-7xl px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Profile</h1>
            <p className="mt-1 text-sm text-white/60">
              View and edit your account details.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={openEdit}
              className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-black hover:bg-sky-400"
            >
              ✎ Edit Profile
            </button>
          </div>
        </div>

        {/* Profile Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            {/* Left */}
            <div className="flex items-start gap-4">
              <div className="h-16 w-16 rounded-2xl bg-white/10" />
              <div>
                <div className="text-xl font-semibold">{profile.fullName}</div>
                <div className="mt-1 text-sm text-white/60">{profile.email}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Pill>{profile.role}</Pill>
                  <Pill>{profile.location}</Pill>
                  <Pill>{profile.company}</Pill>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="rounded-2xl border border-white/10 bg-[#0b1220]/40 p-4 md:w-[360px]">
              <div className="text-sm font-semibold">About</div>
              <div className="mt-2 text-sm text-white/70">{profile.bio}</div>
              <div className="mt-4 grid grid-cols-1 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs text-white/60">Phone</div>
                  <div className="mt-1 text-sm font-semibold">{profile.phone}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <div className="text-xs text-white/60">Role</div>
                  <div className="mt-1 text-sm font-semibold">{profile.role}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Details grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Field label="Full Name" value={profile.fullName} />
            <Field label="Email" value={profile.email} />
            <Field label="Phone" value={profile.phone} />
            <Field label="Role" value={profile.role} />
            <Field label="Company" value={profile.company} />
            <Field label="Location" value={profile.location} />
          </div>
        </div>

        {/* Security */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-lg font-semibold">Security</div>
              <div className="mt-1 text-sm text-white/60">
                Change your password (UI demo).
              </div>
            </div>
          </div>

          <form onSubmit={onPasswordSave} className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="md:col-span-1">
              <label className="text-xs text-white/60">Current Password</label>
              <input
                type="password"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                placeholder="••••••••"
              />
            </div>

            <div className="md:col-span-1">
              <label className="text-xs text-white/60">New Password</label>
              <input
                type="password"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                placeholder="••••••••"
              />
            </div>

            <div className="md:col-span-1">
              <label className="text-xs text-white/60">Confirm Password</label>
              <input
                type="password"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                placeholder="••••••••"
              />
            </div>

            <div className="md:col-span-3 flex justify-end">
              <button
                type="submit"
                className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-black hover:bg-sky-400"
              >
                Save Password
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0b1220] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-lg font-semibold">Edit Profile</div>
                <div className="text-sm text-white/60">
                  Update your profile details.
                </div>
              </div>
              <button
                onClick={closeEdit}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <form onSubmit={onSave} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs text-white/60">Full Name</label>
                  <input
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Email</label>
                  <input
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Phone</label>
                  <input
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="+91 ..."
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Role</label>
                  <select
                    value={form.role}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, role: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Super Admin">Super Admin</option>
                    <option value="Subscriber">Subscriber</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/60">Company</label>
                  <input
                    value={form.company}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, company: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="Company name"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/60">Location</label>
                  <input
                    value={form.location}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, location: e.target.value }))
                    }
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="City, Country"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs text-white/60">Bio</label>
                  <textarea
                    value={form.bio}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, bio: e.target.value }))
                    }
                    rows={4}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none"
                    placeholder="Short description about you..."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeEdit}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-sky-500 px-4 py-2 text-sm font-semibold text-black hover:bg-sky-400"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
