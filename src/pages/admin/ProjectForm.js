import React, { useState } from 'react'
import { languages } from '../../context/translations';

const emptyProject = {
  image: "",
  link: "",
  title: { ar: "", en: "", de: "", ru: "" },
  des: { ar: "", en: "", de: "", ru: "" },
};

const ProjectForm = ({ initial, onSubmit, onCancel, submitting }) => {
  const [form, setForm] = useState(initial || emptyProject);
  const [activeLang, setActiveLang] = useState("ar");
  const [error, setError] = useState("");

  const setField = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const setLangField = (field, lang, value) =>
    setForm((f) => ({ ...f, [field]: { ...f[field], [lang]: value } }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    for (const l of languages) {
      if (!form.title[l.code].trim() || !form.des[l.code].trim()) {
        setError(`يرجى تعبئة العنوان والوصف للغة: ${l.label}`);
        return;
      }
    }
    if (!form.image.trim() || !form.link.trim()) {
      setError("يرجى تعبئة رابط الصورة ورابط المشروع");
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-[#191b1e] p-6 rounded-lg">
      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-400">رابط الصورة (image URL)</label>
        <input
          className="contactInput"
          value={form.image}
          onChange={(e) => setField("image", e.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm text-gray-400">رابط المشروع (link)</label>
        <input
          className="contactInput"
          value={form.link}
          onChange={(e) => setField("link", e.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex gap-2 flex-wrap">
          {languages.map((l) => (
            <button
              type="button"
              key={l.code}
              onClick={() => setActiveLang(l.code)}
              className={`px-4 py-2 rounded-full text-sm border duration-300 ${
                activeLang === l.code
                  ? "border-designColor text-designColor"
                  : "border-gray-600 text-gray-400 hover:text-gray-200"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 mt-2">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">الاسم ({activeLang})</label>
            <input
              className="contactInput"
              value={form.title[activeLang]}
              onChange={(e) => setLangField("title", activeLang, e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">الوصف ({activeLang})</label>
            <textarea
              className="contactTextArea"
              rows={3}
              value={form.des[activeLang]}
              onChange={(e) => setLangField("des", activeLang, e.target.value)}
            />
          </div>
        </div>
      </div>

      {error && <p className="text-designColor text-sm">{error}</p>}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 bg-designColor text-white rounded-lg disabled:opacity-50"
        >
          {submitting ? "جارٍ الحفظ..." : "حفظ"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-designColor hover:text-designColor duration-300"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
};

export default ProjectForm
