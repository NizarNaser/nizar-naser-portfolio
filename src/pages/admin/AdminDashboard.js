import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext';
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../../api/projects';
import ProjectForm from './ProjectForm';

const AdminDashboard = () => {
  const { token, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");
  const [editing, setEditing] = useState(null); // null | "new" | project object
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    setStatus("loading");
    fetchProjects()
      .then((data) => {
        setProjects(data || []);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  };

  useEffect(load, []);

  const handleCreate = async (data) => {
    setSubmitting(true);
    setError("");
    try {
      await createProject(data, token);
      setEditing(null);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (id, data) => {
    setSubmitting(true);
    setError("");
    try {
      await updateProject(id, data, token);
      setEditing(null);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("هل تريد حذف هذا المشروع؟")) return;
    try {
      await deleteProject(id, token);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full py-10 flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl text-gray-200 font-medium">لوحة التحكم - المشاريع</h1>
        <button
          onClick={logout}
          className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-designColor hover:text-designColor duration-300"
        >
          تسجيل الخروج
        </button>
      </div>

      {error && <p className="text-designColor text-sm">{error}</p>}

      {editing === "new" && (
        <ProjectForm
          onSubmit={handleCreate}
          onCancel={() => setEditing(null)}
          submitting={submitting}
        />
      )}

      {editing && editing !== "new" && (
        <ProjectForm
          initial={{
            image: editing.image,
            link: editing.link,
            title: editing.title,
            des: editing.des,
          }}
          onSubmit={(data) => handleUpdate(editing.id, data)}
          onCancel={() => setEditing(null)}
          submitting={submitting}
        />
      )}

      {!editing && (
        <button
          onClick={() => setEditing("new")}
          className="self-start px-6 py-3 bg-designColor text-white rounded-lg"
        >
          + إضافة مشروع
        </button>
      )}

      {status === "loading" && <p className="text-gray-400">جارٍ التحميل...</p>}
      {status === "error" && <p className="text-gray-400">تعذّر تحميل المشاريع.</p>}

      {status === "ready" && !editing && (
        <div className="flex flex-col gap-4">
          {projects.length === 0 && (
            <p className="text-gray-400">لا توجد مشاريع بعد. أضف أول مشروع.</p>
          )}
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 bg-[#191b1e] p-4 rounded-lg"
            >
              <img
                src={p.image}
                alt={p.title.ar}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-gray-200 font-medium truncate">{p.title.ar}</h3>
                <p className="text-gray-500 text-sm truncate">{p.des.ar}</p>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-designColor text-sm break-all"
                >
                  {p.link}
                </a>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => setEditing(p)}
                  className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-designColor hover:text-designColor duration-300"
                >
                  تعديل
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-red-500 hover:text-red-500 duration-300"
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard
