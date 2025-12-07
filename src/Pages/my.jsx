import React, { useRef, useState, useEffect } from "react";
import { Editor } from "@toast-ui/react-editor";
import "@toast-ui/editor/dist/toastui-editor.css";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css"; // تم تاریک حرفه‌ای برای سینتکس
import './editor-font.css'; // فونت فارسی + فونت کد + رنگ‌بندی حرفه‌ای

export default function Blog() {
  const editorRef = useRef(null);

  // State ها
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("پیش‌نویس");
  const [visibility, setVisibility] = useState("عمومی");
  const [scheduled, setScheduled] = useState("");
  const [seoScore, setSeoScore] = useState(0);
  const [categories, setCategories] = useState(["عمومی", "اخبار", "آموزش"]);
  const [selectedCategory, setSelectedCategory] = useState("عمومی");
  const [tags, setTags] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [featuredImage, setFeaturedImage] = useState(null);

  const getMarkdown = () => editorRef.current?.getInstance?.()?.getMarkdown() || "";
  const getHTML = () => editorRef.current?.getInstance?.()?.getHTML() || "";

  const handleSaveDraft = () => {
    const payload = {
      title,
      markdown: getMarkdown(),
      html: getHTML(),
      category: selectedCategory,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      excerpt,
      status: "پیش‌نویس",
      featuredImage,
    };
    console.log("Save Draft ->", payload);
    alert("پیش‌نویس ذخیره شد — به کنسول نگاه کن");
  };

  const handlePublish = () => {
    const payload = {
      title,
      markdown: getMarkdown(),
      html: getHTML(),
      category: selectedCategory,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      excerpt,
      status: "منتشر شده",
      visibility,
      scheduled,
      featuredImage,
    };
    console.log("Publish ->", payload);
    setStatus("منتشر شده");
    alert("پست منتشر شد — به کنسول نگاه کن");
  };

  const handlePreview = () => {
    const html = getHTML();
    const w = window.open("", "preview", "width=900,height=700");
    w.document.write(`<!doctype html><html dir="rtl"><head><meta charset="utf-8"><title>پیش‌نمایش</title></head><body>${html}</body></html>`);
    w.document.close();
  };

  const onImageChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setFeaturedImage({ file: f, url });
  };

  const analyzeSeo = () => {
    const md = getMarkdown();
    let score = 0;
    if (title.length > 10) score += 30;
    if (md.length > 200) score += 30;
    if (tags.split(",").filter(Boolean).length > 0) score += 20;
    if (featuredImage) score += 20;
    setSeoScore(score);
  };

  // Prism برای رنگ‌بندی سینتکس
  useEffect(() => {
    Prism.highlightAll();
  });

  return (
    <div style={{ fontFamily: 'Vazir, sans-serif', backgroundColor: '#1e1e1e', color: '#ffffff', minHeight: '100vh', padding: '20px' }} dir="rtl">
      <div style={{ display: 'flex', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Editor */}
        <div style={{ flex: 2, backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '20px' }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="افزودن عنوان"
            style={{
              width: '100%',
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '15px',
              padding: '10px',
              backgroundColor: '#2a2a2a',
              border: 'none',
              borderBottom: '2px solid #444',
              color: '#fff',
              outline: 'none'
            }}
          />
          
          <Editor
            ref={editorRef}
            initialValue={`## شروع به نوشتن کنید...\n\n\`\`\`javascript\nconsole.log("Hello world!");\n\`\`\``}
            previewStyle="vertical"
            height="500px"
            initialEditType="markdown"
            useCommandShortcut={true}
            hooks={{
              addImageBlobHook: async (blob, callback) => {
                const url = URL.createObjectURL(blob);
                callback(url, blob.name);
              }
            }}
          />

          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button onClick={handleSaveDraft} style={{ padding: '10px 15px', backgroundColor: '#555', color: '#fff', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>ذخیره پیش‌نویس</button>
            <button onClick={handlePreview} style={{ padding: '10px 15px', backgroundColor: '#444', color: '#fff', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>پیش‌نمایش</button>
            <button onClick={() => { analyzeSeo(); alert('آنالیز سئو انجام شد'); }} style={{ padding: '10px 15px', backgroundColor: '#fbbf24', color: '#000', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>آنالیز سئو</button>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>

          {/* انتشار */}
          <div style={{ backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '15px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '10px' }}>انتشار</h3>
            <div style={{ fontSize: '14px', marginBottom: '5px' }}>وضعیت: <strong>{status}</strong></div>
            <div style={{ fontSize: '14px', marginBottom: '5px' }}>قابلیت مشاهده: <strong>{visibility}</strong></div>

            <label style={{ display: 'block', marginTop: '10px', fontSize: '14px' }}>زمان‌بندی انتشار</label>
            <input type="datetime-local" value={scheduled} onChange={(e) => setScheduled(e.target.value)} style={{ width: '100%', padding: '5px', borderRadius: '5px', backgroundColor: '#1e1e1e', border: '1px solid #444', color: '#fff', marginTop: '5px' }} />

            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button onClick={handleSaveDraft} style={{ flex: 1, padding: '10px', backgroundColor: '#555', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>ذخیره پیش‌نویس</button>
              <button onClick={handlePublish} style={{ flex: 1, padding: '10px', backgroundColor: '#1e40af', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>انتشار</button>
            </div>
            <button onClick={() => { setStatus('پیش‌نویس'); alert('وضعیت به پیش‌نویس بازگشت'); }} style={{ marginTop: '10px', fontSize: '12px', color: '#aaa', background: 'none', border: 'none', cursor: 'pointer' }}>بازگشت به پیش‌نویس</button>
          </div>

          {/* SEO */}
          <div style={{ backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '15px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '10px' }}>رتبه سئو</h3>
            <div style={{ width: '100%', backgroundColor: '#444', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${seoScore}%`, height: '100%', backgroundColor: seoScore > 70 ? '#16a34a' : seoScore > 40 ? '#f97316' : '#ef4444', borderRadius: '4px' }}></div>
            </div>
            <div style={{ marginTop: '5px', fontSize: '14px' }}>امتیاز: <strong>{seoScore} / 100</strong></div>
            <div style={{ marginTop: '5px', fontSize: '12px', color: '#aaa' }}>نکاتی: عنوان طولانی‌تر، تصویر شاخص، استفاده از تگ‌ها</div>
          </div>

          {/* دسته‌ها */}
          <div style={{ backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '15px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '5px' }}>دسته‌ها</h3>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} style={{ width: '100%', padding: '5px', borderRadius: '5px', backgroundColor: '#1e1e1e', border: '1px solid #444', color: '#fff' }}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* تگ‌ها */}
          <div style={{ backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '15px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '5px' }}>برچسب‌ها</h3>
            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="با کاما جدا کنید" style={{ width: '100%', padding: '5px', borderRadius: '5px', backgroundColor: '#1e1e1e', border: '1px solid #444', color: '#fff' }} />
            <div style={{ marginTop: '5px', fontSize: '12px', color: '#aaa' }}>تعداد: {tags.split(',').filter(Boolean).length}</div>
          </div>

          {/* تصویر شاخص */}
          <div style={{ backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '15px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '5px' }}>تصویر شاخص</h3>
            {featuredImage ? (
              <>
                <img src={featuredImage.url} alt="featured" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '5px' }} />
                <button onClick={() => setFeaturedImage(null)} style={{ marginTop: '5px', width: '100%', padding: '5px', backgroundColor: '#555', border: 'none', borderRadius: '5px', color: '#fff', cursor: 'pointer' }}>حذف</button>
              </>
            ) : (
              <input type="file" accept="image/*" onChange={onImageChange} style={{ width: '100%', marginTop: '5px' }} />
            )}
          </div>

          {/* خلاصه */}
          <div style={{ backgroundColor: '#2a2a2a', borderRadius: '10px', padding: '15px' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '5px' }}>خلاصه</h3>
            <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={4} style={{ width: '100%', padding: '5px', borderRadius: '5px', backgroundColor: '#1e1e1e', border: '1px solid #444', color: '#fff' }} placeholder="خلاصه‌ای کوتاه برای نتایج نمایش"></textarea>
          </div>

        </div>
      </div>
    </div>
  );
}
